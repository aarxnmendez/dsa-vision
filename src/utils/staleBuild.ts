const LAST_RELOAD_KEY = "dsavision-stale-reload";
/** A second failure this soon is not an old build, so reloading again would loop. */
const RELOAD_PAUSE_MS = 30_000;

/**
 * A new deploy removes the files of the previous one, so a tab left open cannot
 * download the pages it has not visited yet. Reloading once brings the new build.
 */
export function reloadOnStaleBuild(): void {
  window.addEventListener("vite:preloadError", (event) => {
    if (!navigator.onLine) {
      return;
    }
    try {
      const lastReload = Number(window.sessionStorage.getItem(LAST_RELOAD_KEY));
      if (Date.now() - lastReload < RELOAD_PAUSE_MS) {
        return;
      }
      window.sessionStorage.setItem(LAST_RELOAD_KEY, String(Date.now()));
    } catch {
      // Without storage a loop could not be detected; the error page offers the reload.
      return;
    }
    event.preventDefault();
    window.location.reload();
  });
}
