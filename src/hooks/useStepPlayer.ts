import { usePlayerControls } from "./usePlayerControls";

interface UseStepPlayerOptions<Step> {
  steps: readonly Step[];
  /** Identifies the data and the operation. */
  sceneKey: string;
}

/** Plays the steps of a lesson. */
export function useStepPlayer<Step>({ steps, sceneKey }: UseStepPlayerOptions<Step>) {
  const player = usePlayerControls({ totalSteps: steps.length, dataKey: sceneKey });

  return {
    ...player,
    totalSteps: steps.length,
    currentStep: player.currentIndex >= 0 ? steps[player.currentIndex] : undefined,
    sceneKey,
  };
}
