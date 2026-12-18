import { createContext, useContext } from "react";

/** A visualizer moves through steps; the Big-O lesson through chapters. */
export type GuideVariant = "steps" | "chapters";

export type GuideStepId = "stage" | "controls" | "code" | "data";

/** Parts of the lesson screen the guide points at, marked with `data-guide`. */
export type GuideTarget =
  | "stage"
  | "narration"
  | "controls"
  | "code"
  | "tab-code"
  | "tab-theory"
  | "data";

export interface GuideStep {
  id: GuideStepId;
  /**
   * Every visible target is lit up; the first visible one places the card. A target that
   * only exists in one layout (the code panel on desktop, its tab on a phone) is skipped
   * in the other.
   */
  targets: readonly GuideTarget[];
}

const GUIDE_STEPS: readonly GuideStep[] = [
  { id: "stage", targets: ["stage", "tab-theory"] },
  { id: "controls", targets: ["controls", "narration"] },
  { id: "code", targets: ["code", "tab-code"] },
  { id: "data", targets: ["data"] },
];

/** Steps of the guide for a lesson; the data step needs a lesson with data to set up. */
export function guideSteps(hasDataSetup: boolean): readonly GuideStep[] {
  return hasDataSetup ? GUIDE_STEPS : GUIDE_STEPS.filter((step) => step.id !== "data");
}

/** Props that mark an element as a target of the guide. */
export function guideTarget(target: GuideTarget) {
  return { "data-guide": target };
}

/** True while the guide is open, so the lesson shows the parts it points at. */
export const LessonGuideContext = createContext(false);

export function useIsGuideOpen(): boolean {
  return useContext(LessonGuideContext);
}
