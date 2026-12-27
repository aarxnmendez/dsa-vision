import { useTranslation } from "react-i18next";
import {
  PIECE_BASE_CLASS,
  PIECE_GHOST_CLASS,
  PIECE_STATE_CLASS,
} from "../../constants/visualizerTokens";
import type { FibonacciMode, StripCell } from "../../types/techniques";
import { StagePanel } from "./StagePanels";

interface FibonacciPanelProps {
  mode: Exclude<FibonacciMode, "table">;
  cells: StripCell[];
  callCount: number;
}

/** Under the tree: what each F has cost so far, or what the memory holds. */
export function FibonacciPanel({ mode, cells, callCount }: FibonacciPanelProps) {
  const { t } = useTranslation("structures");

  return (
    <div className="@container w-full shrink-0 short:w-[38%]">
      <StagePanel
        title={t(mode === "memo" ? "techniques.fibonacci.memory" : "techniques.fibonacci.asked")}
        aside={
          <span className="text-sm font-black @lg:text-base">
            {t("techniques.fibonacci.calls", { count: callCount })}
          </span>
        }
      >
        <ol className="flex justify-center gap-1 @lg:gap-2">
          {cells.map(({ value, tone }, index) => (
            <li key={index} className="flex min-w-0 max-w-14 flex-1 flex-col items-center gap-1">
              <span
                className={[
                  "flex h-8 w-full items-center justify-center rounded-lg text-sm font-black tabular-nums transition-colors duration-200 @lg:h-9 @lg:text-base",
                  value === null
                    ? PIECE_GHOST_CLASS
                    : `${PIECE_BASE_CLASS} ${PIECE_STATE_CLASS[tone]}`,
                ].join(" ")}
              >
                {value}
              </span>
              <span className="font-mono text-[10px] font-bold leading-none text-on-surface-variant @lg:text-[11px]">
                F({index})
              </span>
            </li>
          ))}
        </ol>
      </StagePanel>
    </div>
  );
}
