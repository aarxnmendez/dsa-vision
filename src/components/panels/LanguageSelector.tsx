import { useTranslation } from "react-i18next";
import { CODE_LANGUAGES, type CodeLanguage } from "../../data/codeBundle";

interface LanguageSelectorProps {
  value: CodeLanguage;
  onChange: (language: CodeLanguage) => void;
  /** Tabs to show: some lessons do not have their code in C yet. */
  languages?: readonly CodeLanguage[];
}

/** Every language at a glance: short labels keep the five inside the narrow code column. */
export function LanguageSelector({
  value,
  onChange,
  languages = CODE_LANGUAGES,
}: LanguageSelectorProps) {
  const { t } = useTranslation("pages");

  return (
    <div
      role="group"
      aria-label={t("codeLanguages.aria")}
      className="flex min-w-0 gap-0.5 overflow-x-auto no-scrollbar"
    >
      {languages.map((language) => {
        const isSelected = language === value;
        const name = t(`codeLanguages.names.${language}`);
        return (
          <button
            key={language}
            type="button"
            onClick={() => onChange(language)}
            aria-pressed={isSelected}
            aria-label={name}
            title={name}
            className={[
              "h-8 min-w-8 shrink-0 cursor-pointer rounded-lg px-2 text-[13px] font-extrabold transition-colors",
              "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary",
              isSelected
                ? "bg-primary-fixed text-on-primary-fixed"
                : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface",
            ].join(" ")}
          >
            {t(`codeLanguages.short.${language}`)}
          </button>
        );
      })}
    </div>
  );
}
