import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { hasSeenGuide, markGuideSeen } from "../../utils/guidePreference";
import { isOverlayOpen } from "../../utils/keyboard";
import { Icon } from "../ui/Icon";
import {
  GUIDE_CARD_CLASS,
  GUIDE_NEUTRAL_BUTTON_CLASS,
  GUIDE_PRIMARY_BUTTON_CLASS,
} from "./guideStyles";

/** How long a first lesson is on screen before the guide is offered. */
const OFFER_DELAY_MS = 900;

interface GuideButtonProps {
  stepCount: number;
  onStart: () => void;
}

/**
 * "?" button that opens the lesson guide. On the first lesson of a first visit it also
 * offers the guide once, in a small popover that any other press puts away.
 */
export function GuideButton({ stepCount, onStart }: GuideButtonProps) {
  const { t } = useTranslation("common");
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isOfferOpen, setIsOfferOpen] = useState(false);

  useEffect(() => {
    if (hasSeenGuide()) {
      return;
    }
    const timer = window.setTimeout(() => {
      // With a drawer or a dialog in the way, the next lesson makes the offer.
      if (hasSeenGuide() || isOverlayOpen()) {
        return;
      }
      markGuideSeen();
      setIsOfferOpen(true);
    }, OFFER_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isOfferOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setIsOfferOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOfferOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOfferOpen]);

  const start = () => {
    markGuideSeen();
    setIsOfferOpen(false);
    // The guide gives the focus back to whatever had it, and the offer is about to go.
    buttonRef.current?.focus({ preventScroll: true });
    onStart();
  };

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        ref={buttonRef}
        type="button"
        onClick={start}
        aria-haspopup="dialog"
        aria-label={t("guide.open")}
        title={t("guide.open")}
        className="btn-3d btn-3d-sm flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border-2 border-edge bg-surface-container-lowest text-on-surface hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary max-sm:size-9 short:size-10"
      >
        <Icon name="help" className="text-lg" filled={false} />
      </button>

      <div aria-live="polite">
        {isOfferOpen && (
          <div
            className={`${GUIDE_CARD_CLASS} popover-panel absolute right-0 top-full z-40 mt-3 w-[min(18rem,calc(100vw-1.5rem))] p-4 text-left`}
          >
            <div
              className="absolute -top-2 right-3 size-4 rotate-45 border-l-2 border-t-2 border-edge bg-surface-container-lowest"
              aria-hidden="true"
            />
            <p className="relative font-black leading-tight text-on-surface">
              {t("guide.offer.title")}
            </p>
            <p className="relative mt-1 text-sm leading-relaxed text-on-surface-variant">
              {t("guide.offer.text", { steps: stepCount })}
            </p>
            <div className="relative mt-3 flex flex-wrap gap-2">
              <button type="button" onClick={start} className={GUIDE_PRIMARY_BUTTON_CLASS}>
                {t("guide.offer.start")}
              </button>
              <button
                type="button"
                onClick={() => setIsOfferOpen(false)}
                className={GUIDE_NEUTRAL_BUTTON_CLASS}
              >
                {t("guide.offer.dismiss")}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
