/**
 * Motion for visualizer pieces: they lift, travel along an arc and land with a small
 * squash, so a step reads as something physically moving. Every movement is a one-off
 * Web Animation on top of the piece's own styles, and none plays for visitors who ask
 * for reduced motion.
 */

/** Shadow of a piece resting on the board, and of one lifted off it. */
const RESTING_SHADOW = "drop-shadow(0 0 0 rgb(0 0 0 / 0))";
const LIFTED_SHADOW = "drop-shadow(0 14px 10px rgb(15 18 26 / 0.32))";

/** Going up slows down and coming down speeds up, as under gravity. */
const RISE = "cubic-bezier(0.2, 0.6, 0.35, 1)";
const FALL = "cubic-bezier(0.55, 0, 0.8, 0.45)";
const SETTLE = "ease-out";

/** Share of a movement spent travelling; the rest is the landing. */
const TRAVEL_SHARE = 0.72;

const running = new WeakMap<Element, Animation[]>();

export function canAnimate(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof Element.prototype.animate === "function" &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Movement length for a step: longer than a color change, so the path can be followed, yet
 * short enough that the landing ends before the next step while playing. The color change
 * lasts 40% of the step delay (see getStepTransitionMs), so 1.8 times it, plus the landing,
 * fills the step; at its 80 ms floor the delay is the fastest one, 125 ms.
 */
export function motionMs(stepTransitionMs: number): number {
  return Math.round(Math.min(560, stepTransitionMs * (stepTransitionMs <= 80 ? 1.1 : 1.8)));
}

/** Total length of a movement whose travel takes `travelMs`, landing included. */
const withLanding = (travelMs: number) => travelMs / TRAVEL_SHARE;

/**
 * Starts a movement, replacing the one the piece was still playing. Each keyframe carries
 * the easing of its own segment, so the timeline stays linear. Extra layers are added on
 * top of the first one (an arc's height over its travel, for instance).
 */
function play(
  element: Element,
  keyframes: Keyframe[],
  options: KeyframeAnimationOptions,
  ...layers: Keyframe[][]
): void {
  if (!canAnimate()) {
    return;
  }
  running.get(element)?.forEach((animation) => animation.cancel());
  const timing = { easing: "linear", ...options };
  running.set(element, [
    element.animate(keyframes, timing),
    ...layers.map((layer) => element.animate(layer, { ...timing, composite: "add" })),
  ]);
}

/** Landing after arriving at `from`: squash on contact, a small rebound, then rest. */
function landing(base: string, from: number): Keyframe[] {
  const span = 1 - from;
  return [
    { transform: `${base} scale(1.06, 0.92)`, filter: RESTING_SHADOW, offset: from + span * 0.35, easing: SETTLE },
    { transform: `${base} scale(0.98, 1.03)`, offset: from + span * 0.7, easing: SETTLE },
    { transform: `${base} scale(1, 1)`, filter: RESTING_SHADOW, offset: 1 },
  ];
}

/**
 * A sort bar changing slot. Its `left` already slides there in `durationMs`; this adds the
 * height of the jump. Moving right it passes over the other bar, moving left under it.
 */
export function hopBar(element: Element, slots: number, durationMs: number): void {
  const over = slots > 0;
  const lift = over ? Math.min(14 + 10 * Math.abs(slots), 48) : 4;
  const layer = over ? 3 : 1;
  play(
    element,
    [
      { transform: "translateY(0) scale(1, 1)", filter: RESTING_SHADOW, zIndex: layer, easing: RISE },
      {
        transform: `translateY(${-lift}px) scale(${over ? "1.05, 1.05" : "0.92, 0.92"})`,
        filter: over ? LIFTED_SHADOW : `${RESTING_SHADOW} brightness(0.85)`,
        zIndex: layer,
        offset: TRAVEL_SHARE / 2,
        easing: FALL,
      },
      { transform: "translateY(0) scale(1, 1)", filter: RESTING_SHADOW, zIndex: layer, offset: TRAVEL_SHARE },
      ...landing("translateY(0)", TRAVEL_SHARE),
    ],
    { duration: withLanding(durationMs) },
  );
}

/** A piece copied from another place: it flies from there along an arc and lands. */
export function flyFrom(element: Element, from: DOMRect, durationMs: number, lift = 36): void {
  const to = element.getBoundingClientRect();
  arcFrom(
    element,
    from.left + from.width / 2 - (to.left + to.width / 2),
    from.top + from.height / 2 - (to.top + to.height / 2),
    durationMs,
    lift,
  );
}

/**
 * A piece arriving from (dx, dy) along an arc, in its own units (pixels, or SVG units
 * inside a drawing). It travels at an even pace while it rises and falls, as when thrown.
 * A negative lift passes under instead of over.
 */
export function arcFrom(
  element: Element,
  dx: number,
  dy: number,
  durationMs: number,
  lift = 36,
): void {
  if (Math.abs(dx) < 1 && Math.abs(dy) < 1) {
    return;
  }
  const over = lift >= 0;
  const shadow = over ? LIFTED_SHADOW : RESTING_SHADOW;
  const layer = over ? 5 : 1;
  const middle = TRAVEL_SHARE / 2;
  play(
    element,
    [
      { transform: `translate(${dx}px, ${dy}px) scale(1, 1)`, filter: shadow, zIndex: layer, easing: "ease-in-out" },
      { transform: "translate(0, 0) scale(1, 1)", filter: shadow, zIndex: layer, offset: TRAVEL_SHARE },
      ...landing("translate(0, 0)", TRAVEL_SHARE),
    ],
    { duration: withLanding(durationMs) },
    [
      { transform: "translateY(0) scale(1)", easing: RISE },
      { transform: `translateY(${-lift}px) scale(${over ? 1.1 : 0.92})`, offset: middle, easing: FALL },
      { transform: "translateY(0) scale(1)", offset: TRAVEL_SHARE },
      { transform: "translateY(0) scale(1)" },
    ],
  );
}

/** A new piece falling into place from `height` pixels over it, after `delayMs`. */
export function dropIn(element: Element, durationMs: number, height = 56, delayMs = 0): void {
  play(
    element,
    [
      { transform: `translateY(${-height}px) scale(0.92, 1.08)`, opacity: 0, filter: LIFTED_SHADOW, easing: FALL },
      { opacity: 1, offset: 0.2 },
      { transform: "translateY(0) scale(0.96, 1.04)", filter: LIFTED_SHADOW, offset: TRAVEL_SHARE },
      ...landing("translateY(0)", TRAVEL_SHARE),
    ],
    { duration: withLanding(durationMs), delay: delayMs, fill: "backwards" },
  );
}

/**
 * A new piece that comes out of another one: it starts on top of it, (dx, dy) away, and
 * peels off into place.
 */
export function emergeFrom(element: Element, dx: number, dy: number, durationMs: number): void {
  play(
    element,
    [
      { transform: `translate(${dx}px, ${dy}px) scale(1, 1)`, opacity: 0, filter: LIFTED_SHADOW, easing: SETTLE },
      { opacity: 1, offset: 0.25 },
      { transform: "translate(0, 0) scale(1.05, 1.05)", filter: LIFTED_SHADOW, offset: TRAVEL_SHARE },
      ...landing("translate(0, 0)", TRAVEL_SHARE),
    ],
    { duration: withLanding(durationMs) },
  );
}

/** A piece whose slot moved by (dx, dy): it slides over from there, after `delayMs`. */
export function slideFrom(element: Element, dx: number, dy: number, durationMs: number, delayMs = 0): void {
  play(
    element,
    [
      { transform: `translate(${dx}px, ${dy}px)`, easing: "cubic-bezier(0.45, 0, 0.2, 1)" },
      { transform: "translate(0, 0)" },
    ],
    { duration: durationMs, delay: delayMs, fill: "backwards" },
  );
}

/** A new piece sliding in from one side, as into the rear of a queue. */
export function slideIn(element: Element, durationMs: number, distance = 72): void {
  play(
    element,
    [
      { transform: `translate(${distance}px, -18px) rotate(8deg)`, opacity: 0, filter: LIFTED_SHADOW, easing: SETTLE },
      { opacity: 1, offset: 0.3 },
      { transform: "translate(0, 0) rotate(0deg)", filter: LIFTED_SHADOW, offset: TRAVEL_SHARE },
      ...landing("translate(0, 0)", TRAVEL_SHARE),
    ],
    { duration: withLanding(durationMs) },
  );
}

/** The algorithm looks at a piece: it hops once in place. */
export function pop(element: Element, durationMs: number): void {
  play(
    element,
    [
      { transform: "translateY(0) scale(1, 1)", filter: RESTING_SHADOW, easing: RISE },
      { transform: "translateY(-7px) scale(1.1, 1.1)", filter: LIFTED_SHADOW, offset: 0.4, easing: FALL },
      { transform: "translateY(0) scale(1.04, 0.95)", filter: RESTING_SHADOW, offset: 0.75, easing: SETTLE },
      { transform: "translateY(0) scale(1, 1)", filter: RESTING_SHADOW },
    ],
    { duration: durationMs },
  );
}

/** A piece set aside: it sinks a little into the board, after `delayMs` for a ripple. */
export function sink(element: Element, durationMs: number, delayMs = 0): void {
  play(
    element,
    [
      { transform: "translateY(0) scale(1, 1)", easing: "ease-in" },
      { transform: "translateY(7px) scale(0.86, 0.86)", offset: 0.45, easing: SETTLE },
      { transform: "translateY(0) scale(1, 1)" },
    ],
    { duration: durationMs, delay: delayMs },
  );
}

/** The value was found: a jump with a double bounce. */
export function celebrate(element: Element, durationMs: number): void {
  play(
    element,
    [
      { transform: "translateY(0) scale(1, 1)", filter: RESTING_SHADOW, easing: SETTLE },
      { transform: "translateY(0) scale(1.08, 0.9)", offset: 0.12, easing: RISE },
      { transform: "translateY(-16px) scale(0.95, 1.08)", filter: LIFTED_SHADOW, offset: 0.38, easing: FALL },
      { transform: "translateY(0) scale(1.08, 0.92)", filter: RESTING_SHADOW, offset: 0.6, easing: RISE },
      { transform: "translateY(-5px) scale(1, 1)", offset: 0.78, easing: FALL },
      { transform: "translateY(0) scale(1, 1)", filter: RESTING_SHADOW },
    ],
    { duration: durationMs * 1.8 },
  );
}

/** A piece removed in place: a short shake before it goes. */
export function shake(element: Element, durationMs: number): void {
  play(
    element,
    [
      { transform: "translateX(0) rotate(0deg)", easing: "ease-in-out" },
      { transform: "translateX(-4px) rotate(-4deg)", offset: 0.2, easing: "ease-in-out" },
      { transform: "translateX(4px) rotate(4deg)", offset: 0.45, easing: "ease-in-out" },
      { transform: "translateX(-2px) rotate(-2deg)", offset: 0.7, easing: "ease-in-out" },
      { transform: "translateX(0) rotate(0deg)" },
    ],
    { duration: durationMs },
  );
}

/** Where a piece that leaves ends up, relative to where it was. */
export interface Exit {
  x?: number;
  y?: number;
  rotate?: number;
  scale?: number;
}

/**
 * A piece taken off the page: a copy of it, drawn where it was, makes its way out and is
 * then removed. `element` is the detached piece and `rect` its last place on screen.
 */
export function leave(
  element: HTMLElement,
  rect: DOMRect,
  { x = 0, y = 0, rotate = 0, scale = 1 }: Exit,
  durationMs: number,
): void {
  if (!canAnimate()) {
    return;
  }
  const ghost = element.cloneNode(true) as HTMLElement;
  ghost.setAttribute("aria-hidden", "true");
  ghost.removeAttribute("data-active");
  Object.assign(ghost.style, {
    position: "fixed",
    left: `${rect.left}px`,
    top: `${rect.top}px`,
    width: `${rect.width}px`,
    height: `${rect.height}px`,
    margin: "0",
    translate: "none",
    rotate: "none",
    scale: "none",
    transition: "none",
    pointerEvents: "none",
    zIndex: "40",
  });
  document.body.append(ghost);
  const animation = ghost.animate(
    [
      { transform: "translate(0, 0) rotate(0deg) scale(1)", opacity: 1, filter: LIFTED_SHADOW, easing: RISE },
      {
        transform: `translate(${x * 0.2}px, ${y * 0.15 - 6}px) rotate(${rotate * 0.4}deg) scale(1.05)`,
        opacity: 1,
        offset: 0.2,
        easing: "cubic-bezier(0.4, 0, 0.9, 0.6)",
      },
      { transform: `translate(${x}px, ${y}px) rotate(${rotate}deg) scale(${scale})`, opacity: 0, filter: LIFTED_SHADOW },
    ],
    { duration: withLanding(durationMs), fill: "forwards" },
  );
  const remove = () => ghost.remove();
  animation.finished.then(remove, remove);
}

/** Leaves a copy of a piece of a drawing at a point of `svg`, on top of everything. */
function ghostAt(
  element: SVGGElement,
  svg: SVGSVGElement,
  { x, y }: { x: number; y: number },
): { ghost: SVGGElement; remove: () => void } {
  const slot = document.createElementNS("http://www.w3.org/2000/svg", "g");
  slot.setAttribute("transform", `translate(${x} ${y})`);
  slot.setAttribute("aria-hidden", "true");
  const ghost = element.cloneNode(true) as SVGGElement;
  slot.append(ghost);
  svg.append(slot);
  return { ghost, remove: () => slot.remove() };
}

/**
 * The same way out for a piece of a drawing: a copy of it, left at `point` of `svg`,
 * shrinks and falls out of the board, or rises off it to make room for another piece on
 * its way there. `element` is the detached piece.
 */
export function vanish(
  element: SVGGElement,
  svg: SVGSVGElement,
  point: { x: number; y: number },
  direction: "up" | "down",
  durationMs: number,
): void {
  if (!canAnimate()) {
    return;
  }
  const { ghost, remove } = ghostAt(element, svg, point);
  const way =
    direction === "up"
      ? [
          { transform: "translateY(0) scale(1)", opacity: 1, filter: LIFTED_SHADOW, easing: SETTLE },
          { transform: "translateY(-46px) scale(0.7)", opacity: 0, filter: LIFTED_SHADOW },
        ]
      : [
          { transform: "translateY(0) scale(1)", opacity: 1, filter: LIFTED_SHADOW, easing: RISE },
          { transform: "translateY(-8px) scale(1.05)", opacity: 1, offset: 0.25, easing: FALL },
          { transform: "translateY(30px) scale(0.5)", opacity: 0, filter: LIFTED_SHADOW },
        ];
  const animation = ghost.animate(way, {
    // Out of the way before the other one lands.
    duration: direction === "up" ? durationMs * 0.7 : withLanding(durationMs),
    fill: "forwards",
  });
  animation.finished.then(remove, remove);
}

/**
 * A copy of a piece of a drawing flies to another one, which takes its value: `value`, the
 * text of the piece it lands on, shows up when it arrives.
 */
export function carryTo(
  element: SVGGElement,
  svg: SVGSVGElement,
  from: { x: number; y: number },
  to: { x: number; y: number },
  value: SVGElement,
  durationMs: number,
): void {
  if (!canAnimate()) {
    return;
  }
  const { ghost, remove } = ghostAt(element, svg, from);
  const [dx, dy] = [to.x - from.x, to.y - from.y];
  const animation = ghost.animate(
    [
      { transform: "translate(0, 0) scale(1)", filter: LIFTED_SHADOW, easing: "ease-in-out" },
      {
        transform: `translate(${dx / 2}px, ${dy / 2 - 22}px) scale(1.08)`,
        filter: LIFTED_SHADOW,
        offset: 0.5,
        easing: "ease-in-out",
      },
      {
        transform: `translate(${dx}px, ${dy}px) scale(0.92)`,
        opacity: 1,
        filter: LIFTED_SHADOW,
        offset: 0.9,
      },
      { transform: `translate(${dx}px, ${dy}px) scale(0.92)`, opacity: 0 },
    ],
    { duration: withLanding(durationMs), fill: "forwards" },
  );
  value.animate([{ opacity: 0 }, { opacity: 0, offset: 0.85 }, { opacity: 1 }], {
    duration: withLanding(durationMs),
  });
  animation.finished.then(remove, remove);
}
