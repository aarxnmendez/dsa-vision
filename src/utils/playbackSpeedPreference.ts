import { clampPlaybackSpeed, SPEED_DEFAULT_MS } from "../constants/player";

const PLAYBACK_SPEED_KEY = "dsavision-speed";

/** Delay between steps the visitor last chose, so every lesson plays at their pace. */
export function getStoredPlaybackSpeed(): number {
  try {
    const stored = Number(window.localStorage.getItem(PLAYBACK_SPEED_KEY));
    return stored > 0 ? clampPlaybackSpeed(stored) : SPEED_DEFAULT_MS;
  } catch {
    return SPEED_DEFAULT_MS;
  }
}

export function setStoredPlaybackSpeed(speed: number): void {
  try {
    window.localStorage.setItem(PLAYBACK_SPEED_KEY, String(speed));
  } catch {
    // The preference is a convenience; ignore blocked storage.
  }
}
