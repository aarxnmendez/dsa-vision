import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import { BIG_O_LESSON_ID, type CourseLesson } from "../data/course";

/** Resolves the display title of a lesson in the current language. */
export function useLessonTitle() {
  const { t } = useTranslation("common");
  const { t: tCatalog } = useTranslation("catalog");

  return useCallback(
    (lesson: CourseLesson) =>
      lesson.id === BIG_O_LESSON_ID
        ? t("course.bigOLesson")
        : tCatalog(`algorithms.${lesson.id}.title`, { defaultValue: lesson.id }),
    [t, tCatalog],
  );
}
