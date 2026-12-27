import { useTranslation } from "react-i18next";
import {
  ACTIVITY_MAX_COUNT,
  ACTIVITY_MAX_HOUR,
  ACTIVITY_MIN_COUNT,
  ACTIVITY_MIN_HOUR,
  type Activity,
  type ActivityRuleId,
  type HourRange,
} from "../../types/techniques";
import { parseHourRanges } from "../../utils/customInput";
import { CustomInputDialog } from "./CustomInputDialog";
import { DatasetControls } from "./DatasetControls";
import { OperationChoice } from "./OperationChoice";

interface ActivitySetupPanelProps {
  rule: ActivityRuleId;
  activities: Activity[];
  onRuleChange: (rule: ActivityRuleId) => void;
  onSizeChange: (count: number) => void;
  onRandomize: () => void;
  onApplyCustomRanges: (ranges: HourRange[]) => void;
}

const RULES: readonly ActivityRuleId[] = ["end", "start", "shortest"];

export function ActivitySetupPanel({
  rule,
  activities,
  onRuleChange,
  onSizeChange,
  onRandomize,
  onApplyCustomRanges,
}: ActivitySetupPanelProps) {
  const { t } = useTranslation("structures");

  return (
    <div className="flex flex-col gap-3">
      <div className="rounded-2xl border-2 border-surface-variant bg-surface-container-lowest p-3">
        <OperationChoice
          label={t("techniques.activities.rule")}
          value={rule}
          options={RULES.map((id) => ({
            id,
            label: t(`techniques.activities.rules.${id}`),
            note: t(`techniques.activities.notes.${id}`),
          }))}
          onChange={onRuleChange}
        />
      </div>

      <DatasetControls
        sizeLabel={t("techniques.activities.size")}
        size={activities.length}
        sizeMin={ACTIVITY_MIN_COUNT}
        sizeMax={ACTIVITY_MAX_COUNT}
        onSizeChange={onSizeChange}
        onRandomize={onRandomize}
        renderDialog={(close) => (
          <CustomInputDialog
            description={t("techniques.activities.description")}
            fields={[
              {
                label: t("techniques.activities.list"),
                hint: t("techniques.activities.listHint", {
                  min: ACTIVITY_MIN_COUNT,
                  max: ACTIVITY_MAX_COUNT,
                  from: ACTIVITY_MIN_HOUR,
                  to: ACTIVITY_MAX_HOUR,
                }),
                initial: activities.map(({ start, end }) => `${start}-${end}`).join(", "),
              },
            ]}
            onClose={close}
            onSubmit={([text = ""]) => {
              const parsed = parseHourRanges(text);
              if ("error" in parsed) {
                return { field: 0, message: parsed.error };
              }
              onApplyCustomRanges(parsed.ranges);
              return null;
            }}
          />
        )}
      />
    </div>
  );
}
