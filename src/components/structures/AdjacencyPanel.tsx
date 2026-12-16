import { useTranslation } from "react-i18next";
import {
  cellKey,
  type AdjacencyRow,
  type AdjacencyTone,
  type GraphRepresentation,
} from "../../types/graphStructure";

interface AdjacencyPanelProps {
  representation: GraphRepresentation;
  rows: AdjacencyRow[];
  rowTones: Record<string, AdjacencyTone>;
  cellTones: Record<string, AdjacencyTone>;
  weighted: boolean;
  directed: boolean;
}

const CELL_TONE_CLASS: Record<AdjacencyTone | "default" | "empty", string> = {
  default: "border-edge bg-surface-container-lowest text-on-surface",
  empty: "border-surface-variant bg-surface-container-low text-on-surface-variant",
  active: "border-edge bg-state-current text-state-ink",
  added: "border-edge bg-state-done text-state-ink",
  removed: "border-edge border-dashed bg-state-pivot text-state-ink line-through",
};

const ROW_TONE_CLASS: Record<AdjacencyTone, string> = {
  active: "bg-primary-fixed/60",
  added: "bg-state-done/25",
  removed: "bg-state-pivot/25",
};

const cellBaseClass =
  "inline-flex h-7 min-w-7 items-center justify-center rounded-lg border-2 px-1.5 text-xs font-bold tabular-nums transition-colors duration-200";

const headClass =
  "inline-flex h-7 min-w-7 items-center justify-center text-xs font-extrabold text-on-surface-variant";

function AdjacencyList({ rows, rowTones, cellTones, weighted, directed }: AdjacencyPanelProps) {
  const { t } = useTranslation("structures");
  return (
    <ul className="grid grid-cols-1 gap-x-4 gap-y-1 md:grid-cols-2 short:grid-cols-1">
      {rows.map((row) => {
        const tone = rowTones[row.id];
        return (
          <li
            key={row.id}
            className={[
              "flex min-w-0 items-center gap-2 rounded-lg px-2 py-1 transition-colors duration-200",
              tone ? ROW_TONE_CLASS[tone] : "",
            ].join(" ")}
          >
            <span className={headClass}>{row.id}</span>
            <span className="text-on-surface-variant" aria-hidden="true">
              →
            </span>
            <span className="flex flex-wrap gap-1">
              {row.neighbors.length === 0 ? (
                <span className="text-xs italic text-on-surface-variant">
                  {directed ? t("graph.adjacency.noOutgoing") : t("graph.adjacency.noNeighbors")}
                </span>
              ) : (
                row.neighbors.map((entry) => (
                  <span
                    key={entry.to}
                    className={[
                      cellBaseClass,
                      CELL_TONE_CLASS[cellTones[cellKey(row.id, entry.to)] ?? "default"],
                    ].join(" ")}
                  >
                    {weighted ? `${entry.to} · ${entry.weight}` : entry.to}
                  </span>
                ))
              )}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function AdjacencyMatrix({ rows, rowTones, cellTones }: AdjacencyPanelProps) {
  const { t } = useTranslation("structures");
  return (
    <div className="overflow-x-auto">
      <table className="border-separate border-spacing-0.5">
        <caption className="sr-only">{t("graph.adjacency.matrix")}</caption>
        <thead>
          <tr>
            <td />
            {rows.map((column) => (
              <th key={column.id} scope="col">
                <span className={headClass}>{column.id}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const tone = rowTones[row.id];
            return (
              <tr key={row.id} className={tone ? ROW_TONE_CLASS[tone] : ""}>
                <th scope="row">
                  <span className={headClass}>{row.id}</span>
                </th>
                {rows.map((column) => {
                  const entry = row.neighbors.find((item) => item.to === column.id);
                  const cellTone = cellTones[cellKey(row.id, column.id)];
                  return (
                    <td key={column.id}>
                      <span
                        className={[
                          cellBaseClass,
                          CELL_TONE_CLASS[cellTone ?? (entry ? "default" : "empty")],
                        ].join(" ")}
                      >
                        {entry ? entry.weight : 0}
                      </span>
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function AdjacencyPanel(props: AdjacencyPanelProps) {
  return props.representation === "list" ? (
    <AdjacencyList {...props} />
  ) : (
    <AdjacencyMatrix {...props} />
  );
}
