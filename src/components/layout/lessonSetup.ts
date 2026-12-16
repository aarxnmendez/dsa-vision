import { createContext, useContext, type ReactNode } from "react";
import type { IconName } from "../ui/Icon";

export interface LessonSetup {
  title?: string;
  icon?: IconName;
  content: ReactNode;
  panelId: string;
  /** Id of the player button that opens the panel; keyboard focus returns to it. */
  toggleId: string;
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

/** Data setup of the current lesson, or null for lessons without one. */
export const LessonSetupContext = createContext<LessonSetup | null>(null);

export function useLessonSetup(): LessonSetup | null {
  return useContext(LessonSetupContext);
}
