import { useTranslation } from "react-i18next";

export function RouteLoadingFallback() {
  const { t } = useTranslation("common");

  return (
    <div
      className="flex min-h-full flex-1 items-center justify-center bg-background text-on-surface-variant"
      role="status"
      aria-live="polite"
    >
      {t("loadingModule")}
    </div>
  );
}
