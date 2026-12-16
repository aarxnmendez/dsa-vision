import { useCallback, useEffect, useState } from "react";
import { clampPlaybackSpeed } from "../constants/player";
import {
  getStoredPlaybackSpeed,
  setStoredPlaybackSpeed,
} from "../utils/playbackSpeedPreference";

export const IDLE_STEP_INDEX = -1;

interface UsePlayerControlsOptions {
  totalSteps: number;
  /**
   * Identifies the data behind the steps: the lesson goes back to its start when it
   * changes. Steps rebuilt from the same data (another language) keep the position.
   */
  dataKey?: string;
}

/** Position and playback of a lesson. Moving by hand pauses the playback. */
export function usePlayerControls({ totalSteps, dataKey }: UsePlayerControlsOptions) {
  const [currentIndex, setCurrentIndex] = useState(IDLE_STEP_INDEX);
  const [isPlayRequested, setIsPlayRequested] = useState(false);
  const [speed, setSpeedState] = useState(getStoredPlaybackSpeed);
  const [trackedDataKey, setTrackedDataKey] = useState(dataKey);

  const lastIndex = totalSteps - 1;
  const isPlaying = isPlayRequested && currentIndex < lastIndex;

  if (trackedDataKey !== dataKey) {
    setTrackedDataKey(dataKey);
    setCurrentIndex(IDLE_STEP_INDEX);
    setIsPlayRequested(false);
  }

  const onSeek = useCallback(
    (index: number) => {
      setIsPlayRequested(false);
      setCurrentIndex(Math.min(Math.max(index, IDLE_STEP_INDEX), lastIndex));
    },
    [lastIndex],
  );

  const onNext = useCallback(() => {
    setIsPlayRequested(false);
    setCurrentIndex((index) => Math.min(index + 1, lastIndex));
  }, [lastIndex]);

  const onPrev = useCallback(() => {
    setIsPlayRequested(false);
    setCurrentIndex((index) => Math.max(index - 1, IDLE_STEP_INDEX));
  }, []);

  /** Shows the first step at once; from the end it plays the lesson again. */
  const onPlay = useCallback(() => {
    if (lastIndex < 0) return;
    setCurrentIndex((index) => (index < 0 || index >= lastIndex ? 0 : index));
    setIsPlayRequested(true);
  }, [lastIndex]);

  const onPause = useCallback(() => setIsPlayRequested(false), []);

  const onReset = useCallback(() => {
    setIsPlayRequested(false);
    setCurrentIndex(IDLE_STEP_INDEX);
  }, []);

  const setSpeed = useCallback((value: number) => {
    const clamped = clampPlaybackSpeed(value);
    setSpeedState(clamped);
    setStoredPlaybackSpeed(clamped);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;

    const timer = window.setTimeout(
      () => setCurrentIndex((index) => Math.min(index + 1, lastIndex)),
      speed,
    );
    return () => window.clearTimeout(timer);
  }, [isPlaying, currentIndex, lastIndex, speed]);

  return {
    currentIndex,
    setCurrentIndex,
    isPlaying,
    speed,
    setSpeed,
    onSeek,
    onNext,
    onPrev,
    onPlay,
    onPause,
    onReset,
    canGoBack: currentIndex > IDLE_STEP_INDEX,
    canGoForward: currentIndex < lastIndex,
  };
}
