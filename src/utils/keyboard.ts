function isRange(target: EventTarget | null): boolean {
  return target instanceof HTMLInputElement && target.type === "range";
}

/** True when the target takes typed text, so letters and Space belong to it. */
export function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false;
  }

  return (
    target.isContentEditable ||
    (target instanceof HTMLInputElement && !isRange(target)) ||
    target instanceof HTMLTextAreaElement ||
    target instanceof HTMLSelectElement
  );
}

/** True when the arrow keys already move something in the target (text, a slider). */
export function keepsArrowKeys(target: EventTarget | null): boolean {
  return isEditableTarget(target) || isRange(target);
}

const ACTIVATABLE_SELECTOR =
  'button, a[href], summary, [role="button"], [role="tab"], [role="slider"], [role="menuitem"], [role="menuitemradio"]';

/** The control that last took focus from a mouse or touch click, while it keeps it. */
let pointerFocusedControl: EventTarget | null = null;

if (typeof document !== "undefined") {
  // Any focus move (Tab, scripts, a press) forgets the previous click...
  document.addEventListener(
    "focusin",
    () => {
      pointerFocusedControl = null;
    },
    true,
  );
  // ...and a real click (detail > 0; keyboard activation reports 0) marks what it focused.
  document.addEventListener(
    "click",
    (event) => {
      if (event.detail > 0) {
        pointerFocusedControl = document.activeElement;
      }
    },
    true,
  );
}

/** True while a control keeps the focus it got from a click or a tap. */
export function wasFocusedByPointer(target: EventTarget | null): boolean {
  return target !== null && target === pointerFocusedControl;
}

/** True when Space or Enter on this target already does something by itself. */
function isActivatableTarget(target: EventTarget | null): boolean {
  return (
    isEditableTarget(target) ||
    (target instanceof Element && target.closest(ACTIVATABLE_SELECTOR) !== null)
  );
}

/**
 * True when Space should go to the focused control instead of a page shortcut.
 * A button that was just clicked with the mouse keeps focus, but pressing Space
 * afterwards means "play", not "click that button again".
 */
export function keepsSpaceKey(target: EventTarget | null): boolean {
  if (isEditableTarget(target)) {
    return true;
  }
  return isActivatableTarget(target) && !wasFocusedByPointer(target);
}

/** An open dialog, listbox or menu keeps the keyboard for itself. */
export function isOverlayOpen(): boolean {
  return (
    document.querySelector('[role="dialog"], [role="listbox"], [role="menu"]') !== null
  );
}
