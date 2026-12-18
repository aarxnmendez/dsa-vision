import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { useFocusTrap } from "../../hooks/useFocusTrap";
import { Icon } from "../ui/Icon";
import type { GuideStep, GuideTarget, GuideVariant } from "./guideSteps";
import {
  GUIDE_CARD_CLASS,
  GUIDE_NEUTRAL_BUTTON_CLASS,
  GUIDE_PRIMARY_BUTTON_CLASS,
} from "./guideStyles";

interface Size {
  width: number;
  height: number;
}

interface Point {
  top: number;
  left: number;
}

interface Box extends Point, Size {
  radius: number;
}

interface GuideLayout {
  holes: Box[];
  card: Point;
}

type Side = "bottom" | "top" | "right" | "left";

/** Room around a lit part, so its outline and hard shadow stay in the light. */
const HOLE_PADDING = 6;
const CARD_GAP = 14;
const VIEWPORT_MARGIN = 12;
const SIDES: readonly Side[] = ["bottom", "top", "right", "left"];

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(value, max));
}

function isShown(element: HTMLElement): boolean {
  const rect = element.getBoundingClientRect();
  return (
    rect.width > 0 && rect.height > 0 && getComputedStyle(element).visibility !== "hidden"
  );
}

function findTargets(targets: readonly GuideTarget[]): HTMLElement[] {
  return targets.flatMap((target) =>
    [...document.querySelectorAll<HTMLElement>(`[data-guide="${target}"]`)].filter(isShown),
  );
}

/** The lit area around a target, cut to the screen; null when it is off screen. */
function holeFor(element: HTMLElement, viewport: Size): Box | null {
  const rect = element.getBoundingClientRect();
  const top = Math.max(rect.top - HOLE_PADDING, 0);
  const left = Math.max(rect.left - HOLE_PADDING, 0);
  const bottom = Math.min(rect.bottom + HOLE_PADDING, viewport.height);
  const right = Math.min(rect.right + HOLE_PADDING, viewport.width);
  if (bottom <= top || right <= left) {
    return null;
  }
  const radius = parseFloat(getComputedStyle(element).borderTopLeftRadius) || 0;
  return { top, left, width: right - left, height: bottom - top, radius: radius + HOLE_PADDING };
}

function unionOf(boxes: Box[]): Box {
  const top = Math.min(...boxes.map((box) => box.top));
  const left = Math.min(...boxes.map((box) => box.left));
  const bottom = Math.max(...boxes.map((box) => box.top + box.height));
  const right = Math.max(...boxes.map((box) => box.left + box.width));
  return { top, left, width: right - left, height: bottom - top, radius: 0 };
}

function besideBox(box: Box, side: Side, card: Size, viewport: Size): Point | null {
  const maxTop = viewport.height - card.height - VIEWPORT_MARGIN;
  const maxLeft = viewport.width - card.width - VIEWPORT_MARGIN;
  const centeredTop = clamp(box.top + box.height / 2 - card.height / 2, VIEWPORT_MARGIN, maxTop);
  const centeredLeft = clamp(box.left + box.width / 2 - card.width / 2, VIEWPORT_MARGIN, maxLeft);

  switch (side) {
    case "bottom": {
      const top = box.top + box.height + CARD_GAP;
      return top <= maxTop ? { top, left: centeredLeft } : null;
    }
    case "top": {
      const top = box.top - CARD_GAP - card.height;
      return top >= VIEWPORT_MARGIN ? { top, left: centeredLeft } : null;
    }
    case "right": {
      const left = box.left + box.width + CARD_GAP;
      return left <= maxLeft ? { top: centeredTop, left } : null;
    }
    case "left": {
      const left = box.left - CARD_GAP - card.width;
      return left >= VIEWPORT_MARGIN ? { top: centeredTop, left } : null;
    }
  }
}

/**
 * Beside everything that is lit if it fits, else beside the first lit part. A part that
 * leaves no room around it gets the card at the foot of the screen.
 */
function placeCard(holes: Box[], card: Size, viewport: Size): Point {
  const anchors = holes.length > 1 ? [unionOf(holes), holes[0]] : holes;
  for (const anchor of anchors) {
    for (const side of SIDES) {
      const point = besideBox(anchor, side, card, viewport);
      if (point) {
        return point;
      }
    }
  }
  return {
    top: Math.max(viewport.height - card.height - VIEWPORT_MARGIN, VIEWPORT_MARGIN),
    left: clamp((viewport.width - card.width) / 2, VIEWPORT_MARGIN, viewport.width),
  };
}

interface LessonGuideProps {
  steps: readonly GuideStep[];
  variant: GuideVariant;
  onClose: () => void;
}

/**
 * Short tour of the lesson screen: it dims the page, lights up one part at a time and
 * explains it in a card beside it.
 */
export function LessonGuide({ steps, variant, onClose }: LessonGuideProps) {
  const { t } = useTranslation("common");
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const cardRef = useRef<HTMLDivElement>(null);
  const nextButtonRef = useRef<HTMLButtonElement>(null);
  const [index, setIndex] = useState(0);
  const [layout, setLayout] = useState<GuideLayout | null>(null);
  const step = steps[index];
  const isFirst = index === 0;
  const isLast = index === steps.length - 1;
  const copyKey =
    variant === "chapters" && step.id !== "data"
      ? (`guide.chapters.${step.id}` as const)
      : (`guide.steps.${step.id}` as const);

  useFocusTrap(cardRef);

  // After the trap has noted where the focus was, so it can give it back on close.
  useEffect(() => {
    nextButtonRef.current?.focus({ preventScroll: true });
  }, []);

  useLayoutEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      const card = cardRef.current;
      if (!card) {
        return;
      }
      const viewport = { width: window.innerWidth, height: window.innerHeight };
      const holes = findTargets(step.targets)
        .map((target) => holeFor(target, viewport))
        .filter((hole): hole is Box => hole !== null);
      const cardSize = { width: card.offsetWidth, height: card.offsetHeight };
      setLayout({ holes, card: placeCard(holes, cardSize, viewport) });
    };

    const schedule = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(measure);
      }
    };

    const targets = findTargets(step.targets);
    targets[0]?.scrollIntoView({ block: "nearest", inline: "nearest" });
    measure();

    const observer = new ResizeObserver(schedule);
    for (const element of [cardRef.current, ...targets]) {
      if (element) {
        observer.observe(element);
      }
    }
    window.addEventListener("resize", schedule);
    window.addEventListener("scroll", schedule, true);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule, true);
    };
  }, [step]);

  const goBack = () => setIndex((current) => Math.max(current - 1, 0));
  const goNext = () => setIndex((current) => Math.min(current + 1, steps.length - 1));

  // On the document, so the keys work wherever the focus is; the lesson's own shortcuts
  // stand aside while a dialog is open.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setIndex((current) => Math.min(current + 1, steps.length - 1));
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setIndex((current) => Math.max(current - 1, 0));
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose, steps.length]);

  const maskId = `${id}-mask`;
  const holes = layout?.holes ?? [];

  return createPortal(
    <div
      className="palette-backdrop fixed inset-0 z-[60]"
      // A click on the dimmed page keeps the focus in the card.
      onMouseDown={(event) => {
        if (!cardRef.current?.contains(event.target as Node)) {
          event.preventDefault();
        }
      }}
    >
      <svg className="absolute inset-0 size-full" aria-hidden="true">
        <defs>
          <mask id={maskId}>
            <rect width="100%" height="100%" fill="white" />
            {holes.map((hole, holeIndex) => (
              <rect
                key={holeIndex}
                className="guide-hole"
                x={hole.left}
                y={hole.top}
                width={hole.width}
                height={hole.height}
                rx={hole.radius}
                fill="black"
              />
            ))}
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          mask={`url(#${maskId})`}
          className="fill-black/50 dark:fill-black/65"
        />
        {holes.map((hole, holeIndex) => (
          <rect
            key={holeIndex}
            className="guide-hole stroke-primary"
            x={hole.left}
            y={hole.top}
            width={hole.width}
            height={hole.height}
            rx={hole.radius}
            fill="none"
            strokeWidth={3}
          />
        ))}
      </svg>

      <div
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-text`}
        tabIndex={-1}
        // Transparent, not hidden, until it is placed: a hidden card could not take focus.
        style={
          layout
            ? { top: layout.card.top, left: layout.card.left }
            : { top: 0, left: 0, opacity: 0 }
        }
        className={`${GUIDE_CARD_CLASS} absolute w-[min(22rem,calc(100vw-1.5rem))] p-4 focus:outline-none sm:p-5`}
      >
        <div className="flex items-center justify-between gap-3">
          <p className="text-[11px] font-black uppercase tracking-wider text-primary tabular-nums">
            {t("guide.progress", { current: index + 1, total: steps.length })}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("guide.close")}
            title={t("guide.close")}
            className="-mr-2 -mt-2 flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-xl text-on-surface-variant transition-colors hover:bg-surface-container hover:text-on-surface focus-visible:outline-2 focus-visible:outline-primary"
          >
            <Icon name="close" filled={false} />
          </button>
        </div>

        <div key={step.id} className="popover-panel">
          <h2
            id={`${id}-title`}
            className="text-lg font-black leading-tight text-on-surface"
          >
            {t(`${copyKey}.title`)}
          </h2>
          <p id={`${id}-text`} className="mt-1.5 text-sm leading-relaxed text-on-surface-variant">
            {t(`${copyKey}.text`)}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={isFirst ? onClose : goBack}
            className={GUIDE_NEUTRAL_BUTTON_CLASS}
          >
            {isFirst ? t("guide.skip") : t("guide.back")}
          </button>
          <button
            ref={nextButtonRef}
            type="button"
            onClick={isLast ? onClose : goNext}
            className={GUIDE_PRIMARY_BUTTON_CLASS}
          >
            {isLast ? t("guide.finish") : t("guide.next")}
            {!isLast && <Icon name="arrow_forward" className="text-base" filled={false} />}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
