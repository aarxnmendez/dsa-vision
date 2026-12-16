import { Suspense, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Outlet, useLocation } from "react-router-dom";
import { AUTHOR_LINKEDIN } from "../../constants/social";
import { findLessonPosition } from "../../data/course";
import { useFocusTrap } from "../../hooks/useFocusTrap";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { useRecordVisit } from "../../hooks/useRecordVisit";
import { CourseRoute } from "../course/CourseRoute";
import { LessonBreadcrumb } from "../course/LessonBreadcrumb";
import { LinkedInIcon } from "../ui/BrandIcons";
import { IconLinkButton } from "../ui/IconLinkButton";
import { AuthorCredit } from "./AuthorCredit";
import { ErrorBoundary } from "./ErrorBoundary";
import { COURSE_ROUTE_PANEL_ID, Navbar } from "./Navbar";
import { RouteLoadingFallback } from "./RouteLoadingFallback";
import { MAIN_CONTENT_ID, SkipLink } from "./SkipLink";

const ROUTE_PINNED_KEY = "dsavision-route-pinned";
/** From this width the route sits beside the lesson instead of over it. */
const PINNED_ROUTE_QUERY = "(min-width: 1280px)";
/** The route scrolls on its own, so the credit below it is always in sight. */
const ROUTE_SCROLL_CLASS = "min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5";

function readPinnedPreference(): boolean {
  try {
    return window.localStorage.getItem(ROUTE_PINNED_KEY) !== "false";
  } catch {
    return true;
  }
}

function storePinnedPreference(isPinned: boolean) {
  try {
    window.localStorage.setItem(ROUTE_PINNED_KEY, String(isPinned));
  } catch {
    // The preference is a convenience; ignore blocked storage.
  }
}

/**
 * App frame shared by every lesson: top bar, learning route and the lesson itself.
 * It is a layout route, so it stays mounted while the visitor moves between lessons.
 */
export function LessonFrame() {
  const { t } = useTranslation("common");
  const { pathname } = useLocation();
  const position = findLessonPosition(pathname);
  const canPin = useMediaQuery(PINNED_ROUTE_QUERY);
  const [isPinned, setIsPinned] = useState(readPinnedPreference);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const drawerRef = useRef<HTMLElement>(null);
  useRecordVisit();
  useFocusTrap(drawerRef, isDrawerOpen && !canPin);

  const isRouteOpen = canPin ? isPinned : isDrawerOpen;
  const closeDrawer = () => setIsDrawerOpen(false);

  const toggleRoute = () => {
    if (canPin) {
      setIsPinned((pinned) => {
        storePinnedPreference(!pinned);
        return !pinned;
      });
      return;
    }
    setIsDrawerOpen((open) => !open);
  };

  useEffect(() => {
    if (!isDrawerOpen || canPin) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsDrawerOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [canPin, isDrawerOpen]);

  const routeFooter = (
    <div className="flex shrink-0 items-center justify-between gap-1 border-t-2 border-surface-variant px-3 py-2.5">
      <AuthorCredit />
      <IconLinkButton
        href={AUTHOR_LINKEDIN.url}
        label={t("footer.linkedinAria", { handle: AUTHOR_LINKEDIN.handle })}
        variant="flat"
      >
        <LinkedInIcon className="size-[18px]" />
      </IconLinkButton>
    </div>
  );

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-background font-body-md text-on-surface">
      <SkipLink />
      <Navbar routeToggle={{ isOpen: isRouteOpen, onToggle: toggleRoute }}>
        {position && <LessonBreadcrumb position={position} />}
      </Navbar>

      <div className="relative flex min-h-0 flex-1">
        {canPin && isPinned && (
          <aside
            id={COURSE_ROUTE_PANEL_ID}
            className="flex w-64 shrink-0 flex-col border-r-2 border-edge bg-surface-container-low"
          >
            <div className={ROUTE_SCROLL_CLASS}>
              <CourseRoute />
            </div>
            {routeFooter}
          </aside>
        )}

        {!canPin && isDrawerOpen && (
          <>
            <div
              className="drawer-backdrop fixed inset-x-0 bottom-0 top-14 z-40 bg-black/40"
              onClick={closeDrawer}
              aria-hidden="true"
            />
            <aside
              id={COURSE_ROUTE_PANEL_ID}
              ref={drawerRef}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              aria-label={t("course.routeAria")}
              className="drawer-panel focus:outline-none fixed bottom-0 left-0 top-14 z-[45] flex w-[min(20rem,88vw)] flex-col border-r-2 border-edge bg-surface-container-low shadow-[6px_0_0_var(--color-edge-shadow)]"
            >
              <div className={ROUTE_SCROLL_CLASS}>
                <CourseRoute onNavigate={closeDrawer} />
              </div>
              {routeFooter}
            </aside>
          </>
        )}

        <main
          id={MAIN_CONTENT_ID}
          tabIndex={-1}
          className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden focus:outline-none"
        >
          <ErrorBoundary resetKey={pathname}>
            <Suspense fallback={<RouteLoadingFallback />}>
              <Outlet />
            </Suspense>
          </ErrorBoundary>
        </main>
      </div>
    </div>
  );
}
