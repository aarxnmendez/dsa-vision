import { useCallback, useEffect, useRef, useState } from "react";
import { isOverlayOpen } from "../utils/keyboard";

/** The button that enters and leaves the full-screen view. */
export const CANVAS_TOGGLE_ID = "canvas-fullscreen-toggle";

/** Full-screen state of a canvas. Escape leaves it, and the page behind does not scroll. */
export function useCanvasFocus() {
  const [isFocused, setIsFocused] = useState(false);
  const returnsFocusRef = useRef(false);

  const onFocusChange = useCallback((focused: boolean, byKeyboard = false) => {
    returnsFocusRef.current = byKeyboard;
    setIsFocused(focused);
  }, []);

  useEffect(() => {
    if (!isFocused) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented && !isOverlayOpen()) {
        onFocusChange(false, true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isFocused, onFocusChange]);

  // Both views draw their own button, so the keyboard focus moves to the new one.
  useEffect(() => {
    if (returnsFocusRef.current) {
      returnsFocusRef.current = false;
      document.getElementById(CANVAS_TOGGLE_ID)?.focus({ preventScroll: true });
    }
  }, [isFocused]);

  return { isFocused, onFocusChange };
}
