import { MAX_DATA_VALUE, MIN_DATA_VALUE } from "../constants/dataLimits";
import i18n from "../i18n";

export interface CustomDatasetPayload {
  array: number[];
  target?: number;
}

interface ParseArrayOptions {
  minElements: number;
  maxElements: number;
  preserveOrder?: boolean;
}

const INTEGER_PATTERN = /^-?\d+$/;

function isWithinLimits(value: number): boolean {
  return value >= MIN_DATA_VALUE && value <= MAX_DATA_VALUE;
}

function valueRangeError(): string {
  return i18n.t("validation.valueRange", {
    ns: "common",
    min: MIN_DATA_VALUE,
    max: MAX_DATA_VALUE,
  });
}

export function parseCustomArrayInput(
  input: string,
  { minElements, maxElements, preserveOrder = false }: ParseArrayOptions,
): { array: number[] } | { error: string } {
  const tokens = input.split(/[,;\s]+/).filter(Boolean);

  if (!tokens.every((token) => INTEGER_PATTERN.test(token))) {
    return { error: i18n.t("validation.invalidNumeric", { ns: "common" }) };
  }

  if (tokens.length < minElements || tokens.length > maxElements) {
    return {
      error: i18n.t("validation.arrayCountRange", {
        ns: "common",
        min: minElements,
        max: maxElements,
        total: tokens.length,
      }),
    };
  }

  const values = tokens.map(Number);
  if (!values.every(isWithinLimits)) {
    return { error: valueRangeError() };
  }

  return { array: preserveOrder ? values : values.sort((a, b) => a - b) };
}

export function parseOptionalTarget(
  input: string,
): { target?: number } | { error: string } {
  const trimmed = input.trim();

  if (!trimmed) {
    return {};
  }
  if (!INTEGER_PATTERN.test(trimmed)) {
    return { error: i18n.t("validation.invalidTarget", { ns: "common" }) };
  }

  const target = Number(trimmed);
  return isWithinLimits(target) ? { target } : { error: valueRangeError() };
}
