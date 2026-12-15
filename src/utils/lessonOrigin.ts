import { findLessonPosition, type CourseLesson } from "../data/course";
import { asRecord, RESUME_NAVIGATION_STATE } from "./visualizerSnapshot";

/** Router `state` for pages outside the route that offer a way back to the lesson. */
export interface LessonOriginState {
  from: string;
}

export interface LessonOrigin {
  lesson: CourseLesson;
  /** Path and query of the lesson, so a Big-O chapter is kept. */
  path: string;
}

/** The lesson the visitor came from, or null when they came from anywhere else. */
export function readLessonOrigin(state: unknown): LessonOrigin | null {
  const from = asRecord(state)?.from;
  if (typeof from !== "string") {
    return null;
  }
  const position = findLessonPosition(from.split("?")[0]);
  return position && { lesson: position.lesson, path: from };
}

/** Reopens a lesson with its data and on the theory the visitor was reading. */
export const RETURN_TO_THEORY_STATE = { ...RESUME_NAVIGATION_STATE, view: "theory" } as const;

export function returnsToTheory(state: unknown): boolean {
  return asRecord(state)?.view === "theory";
}
