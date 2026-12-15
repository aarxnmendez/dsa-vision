import type { MouseEvent } from "react";
import { useTranslation } from "react-i18next";

export const MAIN_CONTENT_ID = "main-content";

/** First stop of the keyboard: jumps over the top bar and the route. */
export function SkipLink() {
  const { t } = useTranslation("common");

  const focusContent = (event: MouseEvent) => {
    event.preventDefault();
    document.getElementById(MAIN_CONTENT_ID)?.focus();
  };

  return (
    <a
      href={`#${MAIN_CONTENT_ID}`}
      onClick={focusContent}
      className="sr-only rounded-xl border-2 border-edge bg-primary px-4 py-2 text-sm font-extrabold text-on-primary focus:not-sr-only focus:fixed focus:left-3 focus:top-2 focus:z-[110]"
    >
      {t("aria.skipToContent")}
    </a>
  );
}
