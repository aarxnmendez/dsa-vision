import { useEffect, useState } from "react";

/** Full-screen state of an infinite canvas; the page behind does not scroll meanwhile. */
export function useCanvasFocus() {
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    if (!isFocused) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isFocused]);

  return { isFocused, setIsFocused };
}
