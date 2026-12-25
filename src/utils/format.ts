import i18n from "../i18n";

/** A figure with two decimals at most, with the separator of the active language. */
export function formatDecimal(value: number): string {
  return new Intl.NumberFormat(i18n.language, { maximumFractionDigits: 2 }).format(value);
}
