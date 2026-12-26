import { useMemo, useRef } from "react";
import { useTranslation } from "react-i18next";
import { PIECE_BASE_CLASS, PIECE_STATE_CLASS } from "../../constants/visualizerTokens";
import type { ElementSize } from "../../hooks/useElementSize";
import { useFollowActive } from "../../hooks/useFollowActive";
import { useStepMotion } from "../../hooks/useStepMotion";
import type { SetFrame, SetMember, SetOperationId, SetSceneSize } from "../../types/hashing";
import { flyFrom, motionMs, pop, sink } from "../../utils/pieceMotion";
import { setLayout } from "../../utils/setLayout";
import { MeasuredStage } from "./MeasuredStage";

interface SetStageProps {
  operation: SetOperationId;
  frame: SetFrame;
  /** Room for every step of the lesson, so its scale never changes halfway. */
  size: SetSceneSize;
  /** Identifies the data and the operation; a new one is drawn without moving the old. */
  sceneKey: string;
  stepTransitionMs: number;
}

const RESULT_TITLES: Record<Exclude<SetOperationId, "unique">, string> = {
  union: "A ∪ B",
  intersection: "A ∩ B",
  difference: "A − B",
};

/** The values that go into a set operation, and the set that comes out of it. */
export function SetStage({ sceneKey, ...scene }: SetStageProps) {
  const { t } = useTranslation("structures");
  const label = t("visualizer.set.ariaLabel", {
    operation: t(`hashing.set.operations.${scene.operation}`),
    count: scene.frame.result.length,
  });

  return (
    <MeasuredStage label={label}>
      {(view) => <Groups key={sceneKey} view={view} {...scene} />}
    </MeasuredStage>
  );
}

function Groups({
  operation,
  frame,
  size,
  view,
  stepTransitionMs,
}: Omit<SetStageProps, "sceneKey"> & { view: ElementSize }) {
  const { t } = useTranslation("structures");
  const boardRef = useRef<HTMLDivElement>(null);
  const layout = useMemo(() => setLayout(view, size), [view, size]);
  const travelMs = motionMs(stepTransitionMs);
  const isList = operation === "unique";
  const groups = [
    { id: "first", title: isList ? t("hashing.set.list") : "A", members: frame.first },
    { id: "second", title: "B", members: frame.second ?? [] },
    {
      id: "result",
      title: isList ? t("hashing.set.result") : RESULT_TITLES[operation],
      members: frame.result,
    },
  ] as const;
  const members = groups.flatMap((group) => group.members);
  useFollowActive(boardRef, members.find(({ tone }) => tone === "current")?.id);

  const memberRef = useStepMotion(
    new Map(members.map((member) => [member.id, member])),
    ({ tone, isFaded }) => `${tone}-${isFaded}`,
    (element, member, last) => {
      if (!last) {
        const source = boardRef.current?.querySelector(`[data-member="${member.sourceId}"]`);
        if (source) {
          flyFrom(element, source.getBoundingClientRect(), travelMs);
        }
      } else if (member.isFaded) {
        sink(element, travelMs);
      } else if (member.tone === "current" || member.tone === "compare") {
        pop(element, travelMs);
      }
    },
  );

  return (
    <div
      ref={boardRef}
      className="relative w-full"
      style={{ height: Math.max(layout.height, view.height) }}
    >
      {groups.map(({ id, title }) => {
        const box = layout.boxes[id];
        const isResult = id === "result";
        return (
          box && (
            <div
              key={id}
              className={[
                "absolute rounded-2xl border-2",
                isResult
                  ? "border-outline bg-surface-container-low"
                  : "border-dashed border-outline-variant bg-surface-container-low/60",
              ].join(" ")}
              style={{ left: box.x, top: box.y, width: box.width, height: box.height }}
            >
              <div
                className={[
                  "flex items-center px-3 font-extrabold text-on-surface-variant",
                  layout.isRoomy ? "gap-3 text-base" : "gap-2 text-xs",
                ].join(" ")}
                style={{ height: layout.titleHeight }}
              >
                {isResult && !isList && <VennIcon operation={operation} isLarge={layout.isRoomy} />}
                {title}
              </div>
            </div>
          )
        );
      })}

      {groups.flatMap(({ id, members: own }) =>
        own.map((member, position) => (
          <Member
            key={member.id}
            member={member}
            isInList={isList && id === "first"}
            size={layout.size}
            {...layout.memberAt(id, position)}
            motionRef={memberRef(member.id)}
          />
        )),
      )}
    </div>
  );
}

interface MemberProps {
  member: SetMember;
  /** The values of a list have an order; they are square, and those of a set are round. */
  isInList: boolean;
  size: number;
  x: number;
  y: number;
  motionRef: (element: HTMLElement | null) => (() => void) | undefined;
}

function Member({ member, isInList, size, x, y, motionRef }: MemberProps) {
  const length = String(member.value).length;
  const textClass =
    size >= 46
      ? length > 2
        ? "text-sm"
        : "text-lg"
      : length > 3
        ? "text-[9px] tracking-tighter"
        : length > 2
          ? "text-[10px]"
          : "text-sm";
  return (
    <div
      className="absolute"
      data-active={member.tone === "current" || undefined}
      style={{ left: x, top: y, width: size, height: size }}
    >
      <div
        ref={motionRef}
        data-member={member.id}
        className={[
          "flex h-full w-full items-center justify-center font-extrabold tabular-nums transition-[background-color,opacity] duration-200",
          isInList ? "rounded-xl" : "rounded-full",
          textClass,
          PIECE_BASE_CLASS,
          PIECE_STATE_CLASS[member.tone],
          member.isFaded ? "opacity-35" : "",
        ].join(" ")}
      >
        {member.value}
      </div>
    </div>
  );
}

/** Two circles of the same size, and the part of them each operation keeps. */
const VENN_REGIONS: Record<Exclude<SetOperationId, "unique">, string> = {
  union: "M17 4.5A9 9 0 1 0 17 19.5A9 9 0 1 0 17 4.5Z",
  intersection: "M17 4.5A9 9 0 0 1 17 19.5A9 9 0 0 1 17 4.5Z",
  difference: "M17 4.5A9 9 0 1 0 17 19.5A9 9 0 0 1 17 4.5Z",
};

function VennIcon({
  operation,
  isLarge,
}: {
  operation: Exclude<SetOperationId, "unique">;
  isLarge: boolean;
}) {
  return (
    <svg
      viewBox="2 2 30 20"
      className={`w-auto ${isLarge ? "h-9" : "h-[18px]"}`}
      aria-hidden="true"
    >
      <path d={VENN_REGIONS[operation]} fill="var(--color-state-done)" />
      <g fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="9" />
        <circle cx="22" cy="12" r="9" />
      </g>
    </svg>
  );
}
