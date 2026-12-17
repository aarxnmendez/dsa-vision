import { useMemo } from "react";
import { useTranslation } from "react-i18next";

/** Formats numbers with the separators of the active language (1,000 or 1.000). */
export function useNumberFormat(options?: Intl.NumberFormatOptions) {
  const { i18n } = useTranslation();
  const key = JSON.stringify(options ?? {});

  return useMemo(
    () => new Intl.NumberFormat(i18n.language, JSON.parse(key) as Intl.NumberFormatOptions),
    [i18n.language, key],
  );
}
