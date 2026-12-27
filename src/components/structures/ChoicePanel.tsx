import type { ChoiceOption } from "../../types/techniques";
import { Icon } from "../ui/Icon";
import { StagePanel } from "./StagePanels";

interface ChoicePanelProps {
  title: string;
  options: readonly ChoiceOption[];
  /** What the panel is for, while there is nothing to choose. */
  hint: string;
  /** Written instead of the result of an option that cannot be. */
  impossible: string;
  /** Whether there may be more than two, so they go in two columns. */
  isWide?: boolean;
}

/** The options of a step side by side, with the one that wins marked. */
export function ChoicePanel({ title, options, hint, impossible, isWide }: ChoicePanelProps) {
  return (
    <StagePanel title={title}>
      <div
        className={[
          "grid min-h-[3.75rem] flex-1 content-center gap-1 @lg:min-h-[4.25rem] @lg:gap-1.5 short:min-h-0",
          isWide ? "grid-cols-2 short:grid-cols-1" : "",
        ].join(" ")}
      >
        {options.length === 0 ? (
          <p className="col-span-full text-xs font-semibold leading-snug text-on-surface-variant">
            {hint}
          </p>
        ) : (
          options.map(({ label, sum, result, isChosen }) => (
            <p
              key={label}
              className={[
                "flex min-w-0 items-center gap-1 rounded-lg border-2 px-1 py-0.5 text-xs @xs:px-1.5 font-bold tabular-nums short:text-[11px] @lg:gap-1.5 @lg:px-2 @lg:py-1 @lg:text-sm",
                isChosen
                  ? "border-edge bg-state-current text-state-ink"
                  : "border-surface-variant bg-surface-container-lowest text-on-surface",
              ].join(" ")}
            >
              <span className="min-w-0 flex-1 truncate">{label}</span>
              {result === null ? (
                <span className="whitespace-nowrap text-[11px] font-semibold opacity-75 @lg:text-xs">
                  {impossible}
                </span>
              ) : (
                <>
                  {sum && <span className="whitespace-nowrap font-semibold opacity-75">{sum} =</span>}
                  <span className="font-black">{result}</span>
                </>
              )}
              {isChosen && <Icon name="check" className="hidden size-3.5 shrink-0 @lg:block short:hidden" />}
            </p>
          ))
        )}
      </div>
    </StagePanel>
  );
}
