import type { ReactElement } from "react";
import type { usePlayerControls } from "../../hooks/usePlayerControls";
import type { NarratedStep } from "../../types/visualizer";
import { PlayerControls, type PlayerControlsProps } from "./PlayerControls";

/** Playback of a lesson, and the step it is at: none before it starts. */
export type LessonPlayer = ReturnType<typeof usePlayerControls> & {
  totalSteps: number;
  currentStep: NarratedStep | undefined;
};

/** The controls of a lesson, as the element its layouts ask for. */
export function lessonPlayerControls(player: LessonPlayer): ReactElement<PlayerControlsProps> {
  return (
    <PlayerControls
      currentIndex={player.currentIndex}
      totalSteps={player.totalSteps}
      isPlaying={player.isPlaying}
      speed={player.speed}
      canGoBack={player.canGoBack}
      canGoForward={player.canGoForward}
      onNext={player.onNext}
      onPrev={player.onPrev}
      onPlay={player.onPlay}
      onPause={player.onPause}
      onReset={player.onReset}
      onSpeedChange={player.setSpeed}
      onSeek={player.onSeek}
    />
  );
}
