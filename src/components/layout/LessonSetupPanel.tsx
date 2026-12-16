import { useCallback, useEffect, useRef, type MouseEvent } from "react";
import { useTranslation } from "react-i18next";
import { useFocusTrap } from "../../hooks/useFocusTrap";
import { Icon } from "../ui/Icon";
import { useLessonSetup } from "./lessonSetup";

interface LessonSetupPanelProps {
  /** Cover the lesson's side column instead of opening as a bottom sheet. */
  docked?: boolean;
}

/** Menus and dialogs opened from the panel render in portals and handle Escape themselves. */
const PORTAL_SURFACES = '[role="listbox"], [role="dialog"], [role="menu"]';

/**
 * Data setup of the lesson. Desktop: over the narration and the code, so the stage stays
 * in sight while the data changes. Small screens: a bottom sheet. It stays mounted while
 * closed so half-typed input survives.
 */
export function LessonSetupPanel({ docked = false }: LessonSetupPanelProps) {
  const { t } = useTranslation("common");
  const setup = useLessonSetup();
  const panelRef = useRef<HTMLElement>(null);
  const isOpen = setup?.isOpen ?? false;
  const close = setup?.close;
  const toggleId = setup?.toggleId;

  useFocusTrap(panelRef, isOpen && !docked);

  const closeWithKeyboard = useCallback(() => {
    close?.();
    if (toggleId) {
      document.getElementById(toggleId)?.focus();
    }
  }, [close, toggleId]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      const hasSurfaceOpen = [...document.querySelectorAll(PORTAL_SURFACES)].some(
        (surface) => surface !== panelRef.current,
      );
      if (event.key === "Escape" && !hasSurfaceOpen) {
        closeWithKeyboard();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [closeWithKeyboard, isOpen]);

  if (!setup) {
    return null;
  }

  const title = setup.title ?? t("lesson.setup");

  // After a mouse click the focus stays free, so Space plays the lesson right away.
  const handleCloseClick = (event: MouseEvent) => {
    if (event.detail === 0) {
      closeWithKeyboard();
    } else {
      setup.close();
    }
  };

  return (
    <>
      {isOpen && !docked && (
        <div
          className="drawer-backdrop fixed inset-0 z-40 bg-black/40"
          onClick={setup.close}
          aria-hidden="true"
        />
      )}

      <section
        ref={panelRef}
        id={setup.panelId}
        tabIndex={-1}
        role={isOpen && !docked ? "dialog" : undefined}
        aria-modal={isOpen && !docked ? true : undefined}
        hidden={!isOpen}
        aria-label={title}
        className={[
          "setup-panel flex flex-col overflow-hidden focus:outline-none border-2 border-edge bg-surface-container-low",
          docked
            ? "absolute inset-0 z-30 rounded-2xl"
            : "fixed inset-x-0 bottom-0 z-[45] max-h-[85dvh] rounded-t-3xl",
        ].join(" ")}
      >
        <div className="flex shrink-0 items-center justify-between gap-3 border-b-2 border-surface-variant py-2 pl-4 pr-2">
          <h2 className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-on-surface-variant">
            <Icon name={setup.icon ?? "database"} className="text-base" filled={false} />
            {title}
          </h2>
          <button
            type="button"
            onClick={handleCloseClick}
            aria-label={t("lesson.closeSetup")}
            className="flex size-9 cursor-pointer items-center justify-center rounded-lg text-on-surface-variant transition-colors hover:bg-surface-container hover:text-on-surface"
          >
            <Icon name="close" filled={false} />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4">
          {setup.content}
        </div>
        <div className="shrink-0 border-t-2 border-surface-variant p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <button
            type="button"
            onClick={handleCloseClick}
            className="btn-3d btn-3d-sm flex h-10 w-full cursor-pointer items-center justify-center rounded-xl border-2 border-edge bg-surface-container-lowest text-sm font-extrabold text-on-surface hover:bg-surface-container"
          >
            {t("lesson.setupDone")}
          </button>
        </div>
      </section>
    </>
  );
}
