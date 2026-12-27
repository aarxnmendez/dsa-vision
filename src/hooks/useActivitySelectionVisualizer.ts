import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { generateActivitySteps, idleActivities } from "../algorithms/activitySelection";
import {
  ACTIVITY_DEFAULT_COUNT,
  type ActivityRuleId,
  type HourRange,
} from "../types/techniques";
import { createActivities, toActivities } from "../utils/activities";
import { parseActivitySnapshot, type ActivitySnapshot } from "../utils/visualizerSnapshotParsers";
import { useStepPlayer } from "./useStepPlayer";
import { usePersistSnapshot, useRestoredSnapshot } from "./useVisualizerSnapshot";

const LESSON_ID = "activity-selection";

export function useActivitySelectionVisualizer() {
  const { i18n } = useTranslation();
  const restored = useRestoredSnapshot(LESSON_ID, parseActivitySnapshot);
  const [data, setData] = useState<ActivitySnapshot>(
    () => restored ?? { rule: "end", activities: createActivities(ACTIVITY_DEFAULT_COUNT) },
  );
  const { rule, activities } = data;
  usePersistSnapshot(LESSON_ID, data);

  const steps = useMemo(
    () => generateActivitySteps(rule, activities),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- locale drives getAlgorithmT()
    [rule, activities, i18n.language],
  );
  const idleBars = useMemo(() => idleActivities(activities), [activities]);
  const player = useStepPlayer({ steps, sceneKey: JSON.stringify([rule, activities]) });

  const setSize = (count: number) => setData({ ...data, activities: createActivities(count) });

  return {
    ...data,
    player,
    idleBars,
    setRule: (next: ActivityRuleId) => setData({ ...data, rule: next }),
    setSize,
    randomize: () => setSize(activities.length),
    applyCustomRanges: (ranges: HourRange[]) =>
      setData({ ...data, activities: toActivities(ranges) }),
  };
}
