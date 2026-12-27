import { PIECE_STATE_CLASS, type PieceState } from "../../constants/visualizerTokens";

interface PanelChip {
  id: string;
  label: string;
  tone?: PieceState;
}

interface PanelChipsProps {
  chips: readonly PanelChip[];
  /** What it says while there are none. */
  empty: string;
}

/** Short names inside a panel, such as the pieces of a solution. */
export function PanelChips({ chips, empty }: PanelChipsProps) {
  return (
    <div className="flex min-h-9 flex-1 flex-wrap content-center items-center gap-1 @lg:min-h-10 @lg:gap-1.5 short:min-h-7 short:gap-0.5">
      {chips.length === 0 ? (
        <p className="text-xs font-semibold leading-snug text-on-surface-variant">{empty}</p>
      ) : (
        chips.map(({ id, label, tone = "done" }) => (
          <span
            key={id}
            className={[
              "flex h-6 min-w-6 items-center justify-center rounded-md border-2 border-edge px-1 text-xs font-black tabular-nums @lg:h-7 @lg:min-w-7 @lg:text-sm short:h-5 short:min-w-5 short:text-[11px]",
              PIECE_STATE_CLASS[tone],
            ].join(" ")}
          >
            {label}
          </span>
        ))
      )}
    </div>
  );
}
