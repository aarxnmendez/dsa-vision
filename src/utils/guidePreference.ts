const GUIDE_SEEN_KEY = "dsavision-guide-seen";

/**
 * True once the lesson guide has been offered. Without storage it reports true: the
 * offer could not be remembered, so it would come back on every lesson.
 */
export function hasSeenGuide(): boolean {
  try {
    return window.localStorage.getItem(GUIDE_SEEN_KEY) === "true";
  } catch {
    return true;
  }
}

export function markGuideSeen(): void {
  try {
    window.localStorage.setItem(GUIDE_SEEN_KEY, "true");
  } catch {
    // Blocked storage: hasSeenGuide already keeps the offer away.
  }
}
