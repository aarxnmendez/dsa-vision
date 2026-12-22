import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { useTranslation } from "react-i18next";
import { SHORT_QUERY } from "../../constants/layout";
import { CANVAS_TOGGLE_ID } from "../../hooks/useCanvasFocus";
import {
  clampScale,
  frameBesideCorner,
  frameWorld,
  zoomAt,
  type CanvasView,
  type WorldItem,
} from "../../utils/canvasView";
import { isMacPlatform } from "../../utils/platform";
import { Icon, type IconName } from "../ui/Icon";

interface InfiniteCanvasProps {
  children: ReactNode;
  worldWidth: number;
  worldHeight: number;
  /** Point of the world that matters now; kept in sight when the world does not fit. */
  followX?: number;
  followY?: number;
  /** With them, a small canvas can use the space beside its buttons too. */
  items?: WorldItem[];
  /** Identifies the data on stage. New data is framed again, even after a manual zoom. */
  sceneKey: string;
  isFocused: boolean;
  onFocusChange: (focused: boolean, byKeyboard?: boolean) => void;
}

interface ActiveView extends CanvasView {
  /** Moves made by the app glide; moves made by hand follow the pointer. */
  glides: boolean;
}

type Gesture =
  | { kind: "pan"; startX: number; startY: number; origin: CanvasView }
  | { kind: "pinch"; distance: number; midX: number; midY: number; origin: CanvasView };

const ZOOM_STEP = 1.25;
const MAX_FIT_SCALE = 1.4;
const MAX_FOCUSED_FIT_SCALE = 2;
/** Room of the buttons in the right corners, with their margins. */
const CORNER_WIDTH = 64;
const TOP_CORNER_HEIGHT = 64;
/** Canvases narrower than `@md`, and phones in landscape, drop the zoom column: two buttons share the top strip. */
const COMPACT_WIDTH = 448;
const COMPACT_STRIP_HEIGHT = 44;
/** The two buttons of a compact canvas, with a little air around them. */
const COMPACT_CORNER = { width: 108, height: 58 };
const BOTTOM_CORNER_HEIGHT = 150;
/** Height of the card with the current step, over a full-screen canvas. */
const STEP_CARD_HEIGHT = 76;
/** Height of the legend, under a full-screen canvas. */
const LEGEND_HEIGHT = 36;

const DOT_GRID_STYLE = {
  backgroundImage:
    "radial-gradient(circle, color-mix(in srgb, var(--color-outline) 35%, transparent) 1px, transparent 1px)",
  backgroundSize: "20px 20px",
} as const;

const CONTROL_CLASS =
  "btn-3d btn-3d-sm size-10 cursor-pointer items-center justify-center rounded-xl border-2 border-edge bg-surface-container-lowest text-on-surface hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

function CanvasButton({
  icon,
  label,
  hint,
  onClick,
  className = "flex",
}: {
  icon: IconName;
  label: string;
  hint?: string;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={hint ? `${label} (${hint})` : label}
      onClick={onClick}
      className={`${CONTROL_CLASS} ${className}`}
    >
      <Icon name={icon} className="text-lg" />
    </button>
  );
}

/** Pannable and zoomable stage. It frames its content by itself until the visitor moves it. */
export function InfiniteCanvas({
  children,
  worldWidth,
  worldHeight,
  followX,
  followY,
  items,
  sceneKey,
  isFocused,
  onFocusChange,
}: InfiniteCanvasProps) {
  const { t } = useTranslation("common");
  const viewportRef = useRef<HTMLDivElement>(null);
  /** Active pointers by id, to tell a one-finger pan from a two-finger pinch. */
  const pointersRef = useRef(new Map<number, { x: number; y: number }>());
  const gestureRef = useRef<Gesture | null>(null);
  const isMovedByHandRef = useRef(false);
  const framedSceneRef = useRef<string | null>(null);
  const [view, setView] = useState<ActiveView>({ x: 0, y: 0, scale: 1, glides: false });

  const frame = useCallback(
    (glides: boolean) => {
      const viewport = viewportRef.current;
      if (!viewport || viewport.clientWidth === 0 || worldWidth <= 0 || worldHeight <= 0) {
        return;
      }
      const size = { width: viewport.clientWidth, height: viewport.clientHeight };
      const isCompact =
        size.width < COMPACT_WIDTH || window.matchMedia(SHORT_QUERY).matches;
      const world = { width: worldWidth, height: worldHeight };
      const besideButtons =
        items && isCompact && !isFocused
          ? frameBesideCorner(size, world, COMPACT_CORNER, items, MAX_FIT_SCALE)
          : null;
      const framed =
        besideButtons ??
        frameWorld(size, world, {
          maxScale: isFocused ? MAX_FOCUSED_FIT_SCALE : MAX_FIT_SCALE,
          topInset: isFocused ? STEP_CARD_HEIGHT : isCompact ? COMPACT_STRIP_HEIGHT : 0,
          bottomInset: isFocused && !isCompact ? LEGEND_HEIGHT : 0,
          cornerWidth: isCompact ? 0 : CORNER_WIDTH,
          topCornerHeight: TOP_CORNER_HEIGHT,
          bottomCornerHeight: BOTTOM_CORNER_HEIGHT,
          follow:
            followX !== undefined && followY !== undefined
              ? { x: followX, y: followY }
              : undefined,
        });
      setView({ ...framed, glides });
    },
    [followX, followY, isFocused, items, worldHeight, worldWidth],
  );

  // Frames the world before it paints, and again whenever it grows.
  useLayoutEffect(() => {
    const isSameScene = framedSceneRef.current === sceneKey;
    framedSceneRef.current = sceneKey;
    if (!isSameScene) {
      isMovedByHandRef.current = false;
    }
    if (!isMovedByHandRef.current) {
      frame(isSameScene);
    }
  }, [frame, sceneKey]);

  // The stage changes size with the window, the route panel and the mobile tabs.
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) {
      return;
    }

    const observer = new ResizeObserver(() => {
      if (!isMovedByHandRef.current) {
        frame(false);
      }
    });
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [frame]);

  const moveByHand = useCallback((next: (current: CanvasView) => CanvasView) => {
    isMovedByHandRef.current = true;
    setView((current) => ({ ...next(current), glides: false }));
  }, []);

  // React attaches wheel listeners as passive, so preventDefault (which keeps the page
  // from scrolling) only works on a native non-passive listener.
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) {
      return;
    }

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();

      // Trackpad pinches report ctrlKey; a plain wheel or two-finger scroll pans.
      if (!event.ctrlKey && !event.metaKey) {
        moveByHand((current) => ({
          ...current,
          x: current.x - event.deltaX,
          y: current.y - event.deltaY,
        }));
        return;
      }

      const rect = viewport.getBoundingClientRect();
      const factor = event.deltaY > 0 ? 0.92 : 1.08;
      moveByHand((current) =>
        zoomAt(current, factor, event.clientX - rect.left, event.clientY - rect.top),
      );
    };

    viewport.addEventListener("wheel", handleWheel, { passive: false });
    return () => viewport.removeEventListener("wheel", handleWheel);
  }, [moveByHand]);

  const startGesture = (current: CanvasView) => {
    const points = [...pointersRef.current.values()];
    const viewport = viewportRef.current;
    if (points.length >= 2 && viewport) {
      const [a, b] = points;
      const rect = viewport.getBoundingClientRect();
      gestureRef.current = {
        kind: "pinch",
        distance: Math.hypot(b.x - a.x, b.y - a.y) || 1,
        midX: (a.x + b.x) / 2 - rect.left,
        midY: (a.y + b.y) / 2 - rect.top,
        origin: current,
      };
    } else if (points.length === 1) {
      gestureRef.current = {
        kind: "pan",
        startX: points[0].x,
        startY: points[0].y,
        origin: current,
      };
    } else {
      gestureRef.current = null;
    }
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) {
      return;
    }

    pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    event.currentTarget.setPointerCapture(event.pointerId);
    startGesture(view);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!pointersRef.current.has(event.pointerId)) {
      return;
    }
    pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });

    const gesture = gestureRef.current;
    const viewport = viewportRef.current;
    if (!gesture || !viewport) {
      return;
    }

    const { origin } = gesture;
    if (gesture.kind === "pan") {
      moveByHand(() => ({
        scale: origin.scale,
        x: origin.x + event.clientX - gesture.startX,
        y: origin.y + event.clientY - gesture.startY,
      }));
      return;
    }

    const [a, b] = [...pointersRef.current.values()];
    if (!a || !b) {
      return;
    }
    const rect = viewport.getBoundingClientRect();
    const scale = clampScale(
      origin.scale * (Math.hypot(b.x - a.x, b.y - a.y) / gesture.distance),
    );
    const midX = (a.x + b.x) / 2 - rect.left;
    const midY = (a.y + b.y) / 2 - rect.top;
    const worldX = (gesture.midX - origin.x) / origin.scale;
    const worldY = (gesture.midY - origin.y) / origin.scale;
    moveByHand(() => ({ scale, x: midX - worldX * scale, y: midY - worldY * scale }));
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!pointersRef.current.delete(event.pointerId)) {
      return;
    }
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    startGesture(view);
  };

  const zoomFromCenter = (factor: number) => {
    const viewport = viewportRef.current;
    if (!viewport) {
      return;
    }
    isMovedByHandRef.current = true;
    setView((current) => ({
      ...zoomAt(current, factor, viewport.clientWidth / 2, viewport.clientHeight / 2),
      glides: true,
    }));
  };

  const resetView = () => {
    isMovedByHandRef.current = false;
    frame(true);
  };

  const zoomHint = t("infiniteCanvas.zoomHint", { key: isMacPlatform() ? "⌘" : "Ctrl" });
  const toggleLabel = isFocused
    ? t("infiniteCanvas.exitFullscreen")
    : t("infiniteCanvas.enterFullscreen");

  return (
    <div
      className={`@container relative isolate min-h-[clamp(10rem,27dvh,17rem)] flex-1 lg:min-h-[13rem] short:min-h-0 overflow-hidden rounded-xl border-2 border-surface-variant bg-surface-container-low ${
        isFocused ? "h-full" : ""
      }`}
    >
      <button
        type="button"
        id={CANVAS_TOGGLE_ID}
        onClick={(event) => onFocusChange(!isFocused, event.detail === 0)}
        aria-label={toggleLabel}
        title={toggleLabel}
        className={`${CONTROL_CLASS} absolute right-3 top-3 z-20 flex`}
      >
        <Icon name={isFocused ? "fullscreen_exit" : "fullscreen"} className="text-xl" />
      </button>

      <div className="absolute right-[3.75rem] top-3 z-20 flex flex-col gap-2 @md:bottom-3 @md:right-3 @md:top-auto short:bottom-auto short:right-[3.75rem] short:top-3">
        <CanvasButton
          icon="add"
          label={t("infiniteCanvas.zoomIn")}
          hint={zoomHint}
          onClick={() => zoomFromCenter(ZOOM_STEP)}
          className="hidden @md:flex short:hidden"
        />
        <CanvasButton
          icon="remove"
          label={t("infiniteCanvas.zoomOut")}
          hint={zoomHint}
          onClick={() => zoomFromCenter(1 / ZOOM_STEP)}
          className="hidden @md:flex short:hidden"
        />
        <CanvasButton
          icon="my_location"
          label={t("infiniteCanvas.resetView")}
          onClick={resetView}
        />
      </div>

      {/* Embedded, a vertical swipe keeps scrolling the page. */}
      <div
        ref={viewportRef}
        className={`absolute inset-0 cursor-grab select-none active:cursor-grabbing ${
          isFocused ? "touch-none" : "touch-pan-y"
        }`}
        style={DOT_GRID_STYLE}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div
          className={`infinite-canvas-world relative ${
            view.glides ? "motion-safe:transition-transform motion-safe:duration-300" : ""
          }`}
          style={{
            width: worldWidth,
            height: worldHeight,
            transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
            transformOrigin: "0 0",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
