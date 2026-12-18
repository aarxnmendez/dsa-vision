const BUTTON_CLASS = [
  "btn-3d btn-3d-sm inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl border-2 border-edge px-4 text-sm font-extrabold",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
].join(" ");

export const GUIDE_PRIMARY_BUTTON_CLASS = `${BUTTON_CLASS} bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container`;

export const GUIDE_NEUTRAL_BUTTON_CLASS = `${BUTTON_CLASS} bg-surface-container-lowest text-on-surface hover:bg-surface-container-low`;

/** Raised card of the guide and of its offer, like the other popovers. */
export const GUIDE_CARD_CLASS =
  "rounded-2xl border-2 border-edge bg-surface-container-lowest shadow-[4px_4px_0_var(--color-edge-shadow)]";
