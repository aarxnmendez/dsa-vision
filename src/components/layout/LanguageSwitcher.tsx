import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import { localizePath } from "../../i18n/localeRoutes";
import {
  resolveAppLocale,
  setStoredLocalePreference,
  type AppLocale,
} from "../../i18n/localePreference";
import { getAppHistory } from "../i18n/appHistory";
import { Icon } from "../ui/Icon";

/** Each language is named in itself, so it is recognisable whatever is active. */
const LANGUAGES: { code: AppLocale; name: string }[] = [
  { code: "es", name: "Español" },
  { code: "en", name: "English" },
];

/** Globe button that opens a short menu with the available languages. */
export function LanguageSwitcher() {
  const { i18n, t } = useTranslation("common");
  const location = useLocation();
  const currentLanguage = resolveAppLocale(i18n.language);
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    menuRef.current
      ?.querySelector<HTMLButtonElement>('[aria-checked="true"]')
      ?.focus();
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isOpen]);

  const close = () => {
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const selectLanguage = (language: AppLocale) => {
    close();
    if (language === currentLanguage) {
      return;
    }
    setStoredLocalePreference(language);
    // Same page in the other language; the router switches the texts with the address.
    getAppHistory().replace(
      `${localizePath(location.pathname, language)}${location.search}${location.hash}`,
      location.state,
    );
  };

  const handleMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape" || event.key === "Tab") {
      event.preventDefault();
      close();
      return;
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") {
      return;
    }

    event.preventDefault();
    const items = Array.from(
      menuRef.current?.querySelectorAll<HTMLButtonElement>("[role=menuitemradio]") ?? [],
    );
    const index = items.indexOf(document.activeElement as HTMLButtonElement);
    const step = event.key === "ArrowDown" ? 1 : -1;
    items[(index + step + items.length) % items.length]?.focus();
  };

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={isOpen ? menuId : undefined}
        aria-label={t("language.switchAria")}
        title={t("language.switchAria")}
        className={[
          "btn-3d btn-3d-sm inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border-2 border-edge px-2.5 text-sm font-extrabold uppercase text-on-surface",
          isOpen
            ? "bg-primary-fixed text-on-primary-fixed"
            : "bg-surface-container-lowest hover:bg-surface-container-low",
        ].join(" ")}
      >
        <Icon name="globe" filled={false} className="text-[18px] max-[359px]:hidden" />
        <span className="tabular-nums">{currentLanguage}</span>
      </button>

      {isOpen && (
        <div
          ref={menuRef}
          id={menuId}
          role="menu"
          aria-label={t("language.switchAria")}
          onKeyDown={handleMenuKeyDown}
          className="popover-panel absolute right-0 top-full z-50 mt-2 w-44 rounded-2xl border-2 border-edge bg-surface-container-lowest p-1.5 shadow-[0_4px_0_var(--color-edge-shadow)]"
        >
          {LANGUAGES.map((language) => {
            const isActive = language.code === currentLanguage;

            return (
              <button
                key={language.code}
                type="button"
                role="menuitemradio"
                aria-checked={isActive}
                lang={language.code}
                onClick={() => selectLanguage(language.code)}
                className={[
                  "flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-sm font-bold outline-none transition-colors focus-visible:bg-surface-container",
                  isActive
                    ? "bg-primary-fixed text-on-primary-fixed"
                    : "text-on-surface hover:bg-surface-container",
                ].join(" ")}
              >
                <span className="flex h-6 w-8 items-center justify-center rounded-md border-2 border-edge bg-surface text-[11px] font-black uppercase text-on-surface">
                  {language.code}
                </span>
                <span className="flex-1">{language.name}</span>
                {isActive && <Icon name="check" className="text-base" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
