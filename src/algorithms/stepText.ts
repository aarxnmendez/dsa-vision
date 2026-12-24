import type { NarratedStep } from "../types/visualizer";

/** What a step says, and the instruction it lights up. */
export interface StepText {
  title: string;
  detail: string;
  explanation: string;
  codeKey: string;
  isComplete?: boolean;
  isError?: boolean;
}

/** The part of a step that is told in words, the same in every lesson that uses it. */
export function describeStep(text: StepText): NarratedStep {
  return {
    statusTitle: text.title,
    statusDetail: text.detail,
    stepExplanation: text.explanation,
    codeKey: text.codeKey,
    isComplete: text.isComplete ?? false,
    isError: text.isError ?? false,
  };
}
