import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Icon } from "../ui/Icon";

interface CopyCodeButtonProps {
  code: string;
}

export function CopyCodeButton({ code }: CopyCodeButtonProps) {
  const { t } = useTranslation("common");
  const [copied, setCopied] = useState(false);
  const label = copied ? t("codePanel.copied") : t("codePanel.copy");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={label}
      title={label}
      className={[
        "flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors",
        "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary",
        copied
          ? "bg-state-done text-state-ink"
          : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface",
      ].join(" ")}
    >
      <Icon name={copied ? "check" : "content_copy"} className="text-lg" filled={false} />
      <span className="sr-only" role="status">
        {copied ? t("codePanel.copied") : ""}
      </span>
    </button>
  );
}
