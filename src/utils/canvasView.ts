/** Position and zoom of the world inside a canvas viewport. */
export interface CanvasView {
  x: number;
  y: number;
  scale: number;
}

interface Size {
  width: number;
  height: number;
}

interface FrameOptions {
  /** Upper limit, so small scenes do not become huge. */
  maxScale: number;
  /** Room kept free at the top, for the step shown over a full-screen canvas. */
  topInset: number;
  /** Room kept free at the bottom, for the legend of a full-screen canvas. */
  bottomInset: number;
  /** Boxes with buttons in the right corners; the world stays out of them. */
  cornerWidth: number;
  topCornerHeight: number;
  bottomCornerHeight: number;
  /** Point of the world to keep in sight when all of it does not fit. */
  follow?: { x: number; y: number };
}

export const MIN_SCALE = 0.25;
export const MAX_SCALE = 3;
/** Below this scale the text is too small to read, so part of the world is left out. */
const READABLE_SCALE = 0.5;
const EDGE_INSET = 20;

export function clampScale(scale: number): number {
  return Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale));
}

/** Centers one axis, or follows a point without leaving empty space at the ends. */
function placeAxis(
  viewport: number,
  startInset: number,
  endInset: number,
  worldSize: number,
  followed: number,
): number {
  const room = viewport - startInset - endInset;
  if (worldSize <= room) {
    return startInset + (room - worldSize) / 2;
  }
  const centered = startInset + room / 2 - followed;
  return Math.min(startInset, Math.max(viewport - endInset - worldSize, centered));
}

/** View that shows the whole world as large as it can without touching the buttons. */
export function frameWorld(
  viewport: Size,
  world: Size,
  { maxScale, topInset, bottomInset, cornerWidth, topCornerHeight, bottomCornerHeight, follow }: FrameOptions,
): CanvasView {
  const top = EDGE_INSET + topInset;
  const below = EDGE_INSET + bottomInset;

  const frame = (rightInset: number): CanvasView => {
    const fitted = Math.min(
      (viewport.width - EDGE_INSET - rightInset) / world.width,
      (viewport.height - top - below) / world.height,
      maxScale,
    );
    const scale = clampScale(follow ? Math.max(fitted, READABLE_SCALE) : fitted);
    const center = { x: world.width / 2, y: world.height / 2 };
    const { x: followX, y: followY } = follow ?? center;
    return {
      scale,
      x: placeAxis(viewport.width, EDGE_INSET, rightInset, world.width * scale, followX * scale),
      y: placeAxis(viewport.height, top, below, world.height * scale, followY * scale),
    };
  };

  const full = frame(EDGE_INSET);
  const right = full.x + world.width * full.scale;
  const bottom = full.y + world.height * full.scale;
  const touchesButtons =
    right > viewport.width - cornerWidth &&
    (full.y < topCornerHeight || bottom > viewport.height - bottomCornerHeight);

  return touchesButtons ? frame(cornerWidth) : full;
}

/** Zooms by a factor while a point of the viewport stays still. */
export function zoomAt(
  view: CanvasView,
  factor: number,
  pointX: number,
  pointY: number,
): CanvasView {
  const scale = clampScale(view.scale * factor);
  const ratio = scale / view.scale;
  return {
    scale,
    x: pointX - (pointX - view.x) * ratio,
    y: pointY - (pointY - view.y) * ratio,
  };
}
