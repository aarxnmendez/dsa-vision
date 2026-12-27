import { useMemo, useRef } from "react";
import { useTranslation } from "react-i18next";
import { PIECE_BASE_CLASS, PIECE_STATE_CLASS } from "../../constants/visualizerTokens";
import type { ElementSize } from "../../hooks/useElementSize";
import { useStepMotion } from "../../hooks/useStepMotion";
import type { CoinToken, StripCell, StripLink } from "../../types/techniques";
import { coinLayout, type CoinLayout } from "../../utils/coinLayout";
import { dropIn, flyFrom, motionMs, pop, sink } from "../../utils/pieceMotion";
import { MeasuredStage } from "./MeasuredStage";
import { StripBoard } from "./StripBoard";

interface CoinStageProps {
  tokens: CoinToken[];
  amount: number;
  cells: StripCell[];
  links: StripLink[];
  paid: number[];
  /** A payment with fewer coins, to draw under the greedy one. */
  better: number[] | null;
  /** Whether the lesson ends with one, so its place is kept from the start. */
  endsWithBetter: boolean;
  /** Identifies the coins, the amount and the strategy. */
  sceneKey: string;
  stepTransitionMs: number;
}

const sum = (coins: readonly number[]) => coins.reduce((total, coin) => total + coin, 0);

/** The coins there are, the table of dynamic programming and what has been paid. */
export function CoinStage({ sceneKey, ...scene }: CoinStageProps) {
  const { t } = useTranslation("structures");
  const label = t("visualizer.payment.ariaLabel", {
    paid: sum(scene.paid),
    amount: scene.amount,
  });

  return (
    <MeasuredStage label={label}>
      {(view) => <Coins key={sceneKey} view={view} {...scene} />}
    </MeasuredStage>
  );
}

function Coins({
  tokens,
  amount,
  cells,
  links,
  paid,
  better,
  endsWithBetter,
  view,
  stepTransitionMs,
}: Omit<CoinStageProps, "sceneKey"> & { view: ElementSize }) {
  const { t } = useTranslation("structures");
  const boardRef = useRef<HTMLDivElement>(null);
  const hasTable = cells.length > 0;
  const reach = Math.max(1, ...tokens.map(({ value }) => value).filter((value) => value <= amount));
  const layout = useMemo(
    () =>
      coinLayout(view, {
        kinds: tokens.length,
        amount,
        reach: hasTable ? reach : null,
        payments: endsWithBetter ? 2 : 1,
      }),
    [view, tokens.length, amount, hasTable, reach, endsWithBetter],
  );
  const travelMs = motionMs(stepTransitionMs);

  const coinRef = useStepMotion(
    new Map(tokens.map((token) => [String(token.value), token])),
    ({ tone, isFaded }) => `${tone}-${isFaded}`,
    (element, { tone, isFaded }) => {
      if (tone === "current") {
        pop(element, travelMs);
      } else if (isFaded) {
        sink(element, travelMs);
      }
    },
  );
  const segmentRef = useStepMotion(
    new Map(paid.map((coin, position) => [String(position), coin])),
    (coin) => coin,
    (element, coin) => {
      const source = boardRef.current?.querySelector(`[data-coin="${coin}"]`);
      if (source) {
        flyFrom(element, source.getBoundingClientRect(), travelMs, 0);
      }
    },
  );
  const betterRef = useStepMotion(
    new Map((better ?? []).map((coin, position) => [String(position), coin])),
    (coin) => coin,
    (element, _coin, _last, position) => dropIn(element, travelMs, 28, Number(position) * 60),
  );

  return (
    <div ref={boardRef} className="relative w-full" style={{ height: layout.height }}>
      {tokens.map((token, position) => {
        const { x, y } = layout.coinAt(position);
        return (
          <div
            key={token.value}
            className="absolute"
            style={{ left: x, top: y, width: layout.coinSize, height: layout.coinSize }}
          >
            <div
              ref={coinRef(String(token.value))}
              data-coin={token.value}
              className={[
                "flex h-full w-full items-center justify-center rounded-full font-black tabular-nums transition-[background-color,opacity] duration-200",
                layout.coinSize >= 44 ? "text-xl" : "text-base",
                PIECE_BASE_CLASS,
                PIECE_STATE_CLASS[token.tone],
                token.isFaded ? "opacity-35" : "",
              ].join(" ")}
            >
              {token.value}
            </div>
          </div>
        );
      })}

      {layout.strip && (
        <>
          <Title top={layout.strip.titleTop} left={layout.strip.cellLeft(0)}>
            {t("techniques.coins.tableTitle")}
          </Title>
          <StripBoard
            cells={cells}
            links={links}
            layout={layout.strip}
            nameOf={String}
            travelMs={travelMs}
          />
        </>
      )}

      <Payment
        title={t(better ? "techniques.coins.greedyPayment" : "techniques.coins.payment")}
        coins={paid}
        amount={amount}
        position={0}
        layout={layout.payment}
        segmentRef={segmentRef}
        tone={better ? "pivot" : "done"}
      />
      {better && (
        <Payment
          title={t("techniques.coins.bestPayment")}
          coins={better}
          amount={amount}
          position={1}
          layout={layout.payment}
          segmentRef={betterRef}
          tone="done"
        />
      )}
    </div>
  );
}

function Title({ top, left, children }: { top: number; left: number; children: string }) {
  return (
    <h3
      className="absolute text-xs font-extrabold leading-none text-on-surface-variant"
      style={{ top, left }}
    >
      {children}
    </h3>
  );
}

interface PaymentProps {
  title: string;
  coins: readonly number[];
  amount: number;
  /** Order among the payments on stage, from top to bottom. */
  position: number;
  layout: CoinLayout["payment"];
  segmentRef: (key: string) => (element: HTMLElement | null) => (() => void) | undefined;
  tone: "done" | "pivot";
}

/** An amount as a bar, with a piece as long as each coin that pays a part of it. */
function Payment({ title, coins, amount, position, layout, segmentRef, tone }: PaymentProps) {
  const { left, unitWidth, barHeight } = layout;
  const starts = coins.map((_, index) => sum(coins.slice(0, index)));
  const paid = sum(coins);
  const rest = amount - paid;
  const top = layout.barTop(position);

  return (
    <>
      <Title top={layout.titleTop(position)} left={left}>
        {title}
      </Title>
      {rest > 0 && (
        <div
          className="absolute rounded-lg border-2 border-dashed border-outline bg-surface-container-low/60"
          style={{
            left: left + paid * unitWidth,
            top,
            width: rest * unitWidth,
            height: barHeight,
          }}
        >
          {Array.from({ length: rest - 1 }, (_, unit) => (
            <span
              key={unit}
              className="absolute inset-y-0 w-px bg-outline-variant"
              style={{ left: `${((unit + 1) / rest) * 100}%` }}
            />
          ))}
        </div>
      )}
      {coins.map((coin, index) => (
        <div
          key={index}
          className="absolute"
          style={{
            left: left + starts[index]! * unitWidth,
            top,
            width: coin * unitWidth,
            height: barHeight,
          }}
        >
          <div
            ref={segmentRef(String(index))}
            className={[
              "flex h-full w-full items-center justify-center rounded-lg text-sm font-black tabular-nums transition-colors duration-200",
              PIECE_BASE_CLASS,
              PIECE_STATE_CLASS[tone],
            ].join(" ")}
          >
            {coin}
          </div>
        </div>
      ))}
    </>
  );
}
