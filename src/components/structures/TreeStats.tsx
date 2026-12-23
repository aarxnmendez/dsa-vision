import { useTranslation } from "react-i18next";
import type { TreeStep } from "../../types/tree";

interface TreeStatsProps {
  step?: TreeStep;
  /** Figures of the tree before the lesson starts. */
  idle: Pick<TreeStep, "nodeCount" | "height">;
  /** The work worth counting in this operation. */
  counter: "comparisons" | "rotations";
}

/**
 * Size and height of the tree, and what the operation has cost so far. The height next to
 * the smallest one possible tells at a glance how good the shape of the tree is.
 */
export function TreeStats({ step, idle, counter }: TreeStatsProps) {
  const { t } = useTranslation("structures");
  const { nodeCount, height } = step ?? idle;
  const stats = [
    { id: "nodes", label: t("tree.stats.nodes"), value: String(nodeCount) },
    {
      id: "height",
      label: t("tree.stats.height"),
      value: String(height),
      note: t("tree.stats.minHeight", { height: Math.ceil(Math.log2(nodeCount + 1)) }),
    },
    {
      id: counter,
      label: t(`tree.stats.${counter}`),
      value: String(step?.[counter] ?? 0),
    },
  ];

  return (
    <dl className="grid w-full shrink-0 grid-cols-3 gap-2 sm:gap-3 short:w-44 short:grid-cols-1 short:content-start">
      {stats.map(({ id, label, value, note }) => (
        <div
          key={id}
          className="flex min-w-0 flex-col gap-0.5 rounded-xl border-2 border-surface-variant bg-surface-container-low px-2.5 py-2 sm:px-3"
        >
          <dt className="truncate text-[11px] font-bold uppercase leading-tight tracking-wider max-sm:normal-case max-sm:tracking-normal text-on-surface-variant">
            {label}
          </dt>
          <dd className="flex flex-wrap items-baseline gap-x-2 text-on-surface">
            <span className="text-lg font-black leading-tight tabular-nums">{value}</span>
            {note && (
              <span className="text-xs font-semibold text-on-surface-variant">{note}</span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
