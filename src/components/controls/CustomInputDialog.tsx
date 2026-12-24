import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { useFocusTrap } from "../../hooks/useFocusTrap";
import { buttonLabelClass } from "../ui/buttonLabel";
import { Icon } from "../ui/Icon";
import { sectionLabelClass } from "../ui/sectionLabel";

/** One text box of the dialog. */
interface CustomInputField {
  label: string;
  hint?: string;
  placeholder?: string;
  initial: string;
}

export interface CustomInputError {
  /** Position of the field that has to be corrected. */
  field: number;
  message: string;
}

interface CustomInputDialogProps {
  description?: string;
  fields: readonly CustomInputField[];
  onClose: () => void;
  /** Applies what was typed, one text per field, or says what is wrong with it. */
  onSubmit: (texts: string[]) => CustomInputError | null;
}

function inputClass(hasError: boolean): string {
  return [
    "w-full rounded-xl border-2 bg-surface px-4 py-3 text-base text-on-surface transition-colors focus:outline-none",
    hasError ? "border-error" : "border-outline-variant focus:border-primary",
  ].join(" ");
}

/** Dialog to type the data of a lesson. It closes once the data is accepted. */
export function CustomInputDialog({
  description,
  fields,
  onClose,
  onSubmit,
}: CustomInputDialogProps) {
  const { t } = useTranslation("common");
  const id = useId();
  const dialogRef = useRef<HTMLFormElement>(null);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [texts, setTexts] = useState(() => fields.map((field) => field.initial));
  const [error, setError] = useState<CustomInputError | null>(null);
  useFocusTrap(dialogRef);

  useEffect(() => {
    inputRefs.current[0]?.focus();
    inputRefs.current[0]?.select();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const problem = onSubmit(texts);
    if (problem) {
      setError(problem);
      inputRefs.current[problem.field]?.focus();
      return;
    }
    onClose();
  };

  return createPortal(
    <div
      className="palette-backdrop fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <form
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${id}-title`}
        aria-describedby={description ? `${id}-description` : undefined}
        tabIndex={-1}
        noValidate
        onSubmit={handleSubmit}
        className="palette-panel m-auto flex w-full max-w-lg flex-col gap-5 rounded-2xl border-2 border-edge bg-surface-container-lowest p-5 shadow-[6px_6px_0_var(--color-edge-shadow)] focus:outline-none sm:p-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id={`${id}-title`} className="text-xl font-black leading-tight text-on-surface">
              {t("dataSetup.customInputTitle")}
            </h2>
            {description && (
              <p
                id={`${id}-description`}
                className="mt-1 text-sm leading-relaxed text-on-surface-variant"
              >
                {description}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("dataSetup.closeModalAria")}
            className="-mr-1 -mt-1 flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-xl text-on-surface-variant transition-colors hover:bg-surface-container hover:text-on-surface"
          >
            <Icon name="close" />
          </button>
        </div>

        {fields.map((field, index) => {
          const message = error?.field === index ? error.message : null;
          const noteId = `${id}-${index}-note`;
          return (
            <div key={field.label} className="flex flex-col gap-2">
              <label htmlFor={`${id}-${index}`} className={sectionLabelClass}>
                {field.label}
              </label>
              <input
                id={`${id}-${index}`}
                ref={(element) => {
                  inputRefs.current[index] = element;
                }}
                type="text"
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                value={texts[index]}
                onChange={(event) => {
                  setTexts(texts.map((text, other) => (other === index ? event.target.value : text)));
                  setError(null);
                }}
                placeholder={field.placeholder}
                aria-invalid={message !== null}
                aria-describedby={message !== null || field.hint ? noteId : undefined}
                className={inputClass(message !== null)}
              />
              {message !== null ? (
                <p id={noteId} role="alert" className="text-sm font-semibold text-error">
                  {message}
                </p>
              ) : (
                field.hint && (
                  <p id={noteId} className="text-sm text-on-surface-variant">
                    {field.hint}
                  </p>
                )
              )}
            </div>
          );
        })}

        <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row">
          <button
            type="button"
            onClick={onClose}
            className={[
              "btn-3d flex-1 cursor-pointer rounded-xl border-2 border-edge bg-surface px-4 py-3 text-on-surface hover:bg-surface-container-low",
              buttonLabelClass,
            ].join(" ")}
          >
            {t("dataSetup.cancel")}
          </button>
          <button
            type="submit"
            className={[
              "btn-3d flex-1 cursor-pointer rounded-xl border-2 border-edge bg-primary px-4 py-3 text-on-primary hover:bg-primary-container hover:text-on-primary-container",
              buttonLabelClass,
            ].join(" ")}
          >
            {t("dataSetup.apply")}
          </button>
        </div>
      </form>
    </div>,
    document.body,
  );
}
