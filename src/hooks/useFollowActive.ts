import { useEffect, type RefObject } from "react";

/**
 * Scrolls the stage just enough to show the element marked with `data-active`, for data
 * that does not fit on screen. `activeKey` changes when another element becomes active.
 */
export function useFollowActive(
  containerRef: RefObject<HTMLElement | null>,
  activeKey: string | number | undefined,
): void {
  useEffect(() => {
    if (activeKey !== undefined) {
      containerRef.current
        ?.querySelector("[data-active]")
        ?.scrollIntoView({ block: "nearest" });
    }
  }, [activeKey, containerRef]);
}
