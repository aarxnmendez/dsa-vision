import { useTranslation } from "react-i18next";
import { useTheme } from "../../hooks/useTheme";
import { Icon } from "../ui/Icon";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { t } = useTranslation("common");
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? t("theme.useLight") : t("theme.useDark")}
      title={isDark ? t("theme.useLight") : t("theme.useDark")}
      className={[
        "btn-3d btn-3d-sm inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border-2 border-edge bg-surface-container-lowest text-[20px] text-on-surface hover:bg-surface-container-low",
        className,
      ].join(" ")}
    >
      <Icon name={isDark ? "light_mode" : "dark_mode"} />
    </button>
  );
}
