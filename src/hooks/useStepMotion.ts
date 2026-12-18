import { useLayoutEffect, useRef } from "react";

/** What a piece shows; a movement plays when it differs from the previous render. */
type Signature = string | number | null;

/** How far a piece's slot moved in the layout since the previous render, in pixels. */
export interface Shift {
  dx: number;
  dy: number;
}

/** A piece that left the page: its element (already detached) and where it was. */
export interface Departure {
  element: HTMLElement;
  rect: DOMRect;
}

/**
 * Plays a movement on each piece whose state changed since the previous render.
 * `states` holds this render's state of every piece by key, and `signature` says when two
 * states look the same. `animate` gets the element, the new state, the previous one
 * (undefined for a piece that just appeared), its key and how far its slot (the parent
 * element) moved, if it did; `leave` gets each piece that is gone, to play its exit on a
 * copy. Nothing plays on the first render, so a lesson never opens mid-animation.
 * Returns the ref for each piece.
 */
export function useStepMotion<State>(
  states: ReadonlyMap<string, State>,
  signature: (state: State) => Signature,
  animate: (
    element: HTMLElement,
    state: State,
    previous: State | undefined,
    key: string,
    shift: Shift | null,
  ) => void,
  leave?: (departure: Departure, previous: State) => void,
): (key: string) => (element: HTMLElement | null) => (() => void) | undefined {
  const elements = useRef(new Map<string, HTMLElement>());
  const departures = useRef(new Map<string, Departure>());
  const slots = useRef(new Map<string, Shift>());
  const previous = useRef<ReadonlyMap<string, State> | null>(null);

  useLayoutEffect(() => {
    const before = previous.current;
    const gone = departures.current;
    departures.current = new Map();
    previous.current = states;
    const lastSlots = slots.current;
    slots.current = new Map();
    // Layout offsets, so scrolling and running movements do not count as moves.
    elements.current.forEach((element, key) => {
      const slot = element.parentElement;
      if (slot) {
        slots.current.set(key, { dx: slot.offsetLeft, dy: slot.offsetTop });
      }
    });
    if (!before) {
      return;
    }
    states.forEach((state, key) => {
      const element = elements.current.get(key);
      const last = before.get(key);
      const from = lastSlots.get(key);
      const to = slots.current.get(key);
      const shift =
        from && to && (Math.abs(from.dx - to.dx) > 1 || Math.abs(from.dy - to.dy) > 1)
          ? { dx: from.dx - to.dx, dy: from.dy - to.dy }
          : null;
      if (element && (last === undefined || shift || signature(last) !== signature(state))) {
        animate(element, state, last, key, shift);
      }
    });
    gone.forEach((departure, key) => {
      const last = before.get(key);
      if (leave && last !== undefined && !states.has(key)) {
        leave(departure, last);
      }
    });
  });

  return (key) => (element) => {
    if (!element) {
      return undefined;
    }
    elements.current.set(key, element);
    // Runs while the element is still on the page, the last moment to see where it was.
    return () => {
      elements.current.delete(key);
      if (leave) {
        departures.current.set(key, { element, rect: element.getBoundingClientRect() });
      }
    };
  };
}
