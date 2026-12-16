import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { useFocusTrap } from "../../hooks/useFocusTrap";
import {
  parseCustomArrayInput,
  parseOptionalTarget,
  type CustomDatasetPayload,
} from "../../utils/customInput";
import { sectionLabelClass } from "../ui/sectionLabel";
import { buttonLabelClass } from "../ui/buttonLabel";
import { Icon } from "../ui/Icon";

interface CustomInputModalProps {
  initialValues: string;
  initialTarget?: string;
  showTargetInput?: boolean;
  preserveArrayOrder?: boolean;
  minElements: number;
  maxElements: number;
  description?: string;
  arrayPlaceholder?: string;
  onClose: () => void;
  onApply: (payload: CustomDatasetPayload) => void;
}

interface FormError {
  field: "values" | "target";
  message: string;
}

function inputClass(hasError: boolean): string {
  return [
    "w-full rounded-xl border-2 bg-surface px-4 py-3 text-base text-on-surface transition-colors focus:outline-none",
    hasError ? "border-error" : "border-outline-variant focus:border-primary",
  ].join(" ");
}

export function CustomInputModal({
  initialValues,
  initialTarget = "",
  showTargetInput = false,
  preserveArrayOrder = false,
  minElements,
  maxElements,
  description,
  arrayPlaceholder = "4, 10, 18, 23, 42, 55",
  onClose,
  onApply,
}: CustomInputModalProps) {
  const { t } = useTranslation("common");
  const id = useId();
  const dialogRef = useRef<HTMLFormElement>(null);
  const valuesInputRef = useRef<HTMLInputElement>(null);
  const targetInputRef = useRef<HTMLInputElement>(null);
  const [valuesInput, setValuesInput] = useState(initialValues);
  const [targetInput, setTargetInput] = useState(initialTarget);
  const [error, setError] = useState<FormError | null>(null);
  useFocusTrap(dialogRef);

  useEffect(() => {
    valuesInputRef.current?.focus();
    valuesInputRef.current?.select();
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
    const values = parseCustomArrayInput(valuesInput, {
      minElements,
      maxElements,
      preserveOrder: preserveArrayOrder,
    });
    if ("error" in values) {
      setError({ field: "values", message: values.error });
      valuesInputRef.current?.focus();
      return;
    }

    const target = showTargetInput ? parseOptionalTarget(targetInput) : {};
    if ("error" in target) {
      setError({ field: "target", message: target.error });
      targetInputRef.current?.focus();
      return;
    }

    onApply({ array: values.array, target: target.target });
    onClose();
  };

  const errorFor = (field: FormError["field"]) =>
    error?.field === field && (
      <p id={`${id}-${field}-error`} role="alert" className="text-sm font-semibold text-error">
        {error.message}
      </p>
    );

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

        <div className="flex flex-col gap-2">
          <label htmlFor={`${id}-values`} className={sectionLabelClass}>
            {t("dataSetup.arrayValues")}
          </label>
          <input
            id={`${id}-values`}
            ref={valuesInputRef}
            type="text"
            autoComplete="off"
            spellCheck={false}
            value={valuesInput}
            onChange={(event) => {
              setValuesInput(event.target.value);
              setError(null);
            }}
            placeholder={arrayPlaceholder}
            aria-invalid={error?.field === "values"}
            aria-describedby={
              error?.field === "values" ? `${id}-values-error` : `${id}-values-hint`
            }
            className={inputClass(error?.field === "values")}
          />
          {errorFor("values") || (
            <p id={`${id}-values-hint`} className="text-sm text-on-surface-variant">
              {t("dataSetup.arrayValuesHint", { min: minElements, max: maxElements })}
            </p>
          )}
        </div>

        {showTargetInput && (
          <div className="flex flex-col gap-2">
            <label htmlFor={`${id}-target`} className={sectionLabelClass}>
              {t("dataSetup.targetOptional")}
            </label>
            <input
              id={`${id}-target`}
              ref={targetInputRef}
              type="text"
              autoComplete="off"
              spellCheck={false}
              value={targetInput}
              onChange={(event) => {
                setTargetInput(event.target.value);
                setError(null);
              }}
              placeholder={t("dataSetup.targetPlaceholder")}
              aria-invalid={error?.field === "target"}
              aria-describedby={
                error?.field === "target" ? `${id}-target-error` : undefined
              }
              className={inputClass(error?.field === "target")}
            />
            {errorFor("target")}
          </div>
        )}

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
