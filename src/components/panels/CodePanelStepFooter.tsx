import { useTranslation } from "react-i18next";
import { Icon } from "../ui/Icon";

interface CodePanelStepFooterProps {
  stepExplanation?: string;
  stepFormula?: string;
  className?: string;
}

export function CodePanelStepFooter({
  stepExplanation,
  stepFormula,
  className = "",
}: CodePanelStepFooterProps) {
  const { t } = useTranslation("common");

  // Before the first step the lesson narration already says how to start.
  if (!stepExplanation && !stepFormula) {
    return null;
  }

  return (
    <div
      className={[
        "max-h-[40%] min-h-[6.75rem] shrink-0 overflow-y-auto border-t-2 border-surface-variant bg-surface-container-low px-4 py-3 low:min-h-[5.5rem] low:py-2 short:min-h-0",
        className,
      ].join(" ")}
    >
      <h2 className="mb-1 flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-on-surface-variant">
        <Icon name="lightbulb" className="text-sm text-tertiary" />
        {t("codePanel.currentStep")}
      </h2>
      <p className="text-sm leading-relaxed text-on-surface">
        {stepExplanation}
        {stepFormula && (
          <>
            <br />
            <br />
            <code className="whitespace-pre rounded-md border border-surface-variant bg-surface-container px-2 py-1">
              {stepFormula}
            </code>
          </>
        )}
      </p>
    </div>
  );
}
