import type { ReactNode } from "react";

const VARIANT_CLASS = {
  raised:
    "btn-3d btn-3d-sm size-10 border-2 border-edge bg-surface-container-lowest text-on-surface hover:bg-surface-container-low",
  flat: "size-9 text-on-surface-variant transition-colors hover:bg-surface-container hover:text-primary",
};

interface IconLinkButtonProps {
  href: string;
  label: string;
  /** "flat" suits a footer, where the links should stay in the background. */
  variant?: keyof typeof VARIANT_CLASS;
  /** The icon. */
  children: ReactNode;
}

/** Square button that opens another site in a new tab. */
export function IconLinkButton({
  href,
  label,
  variant = "raised",
  children,
}: IconLinkButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className={`inline-flex shrink-0 items-center justify-center rounded-xl ${VARIANT_CLASS[variant]}`}
    >
      {children}
    </a>
  );
}
