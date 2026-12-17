type BadgeVariant =
  | "complexity-success"
  | "complexity-error"
  | "complexity-tertiary"
  | "category";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  "complexity-success":
    "bg-secondary-container text-on-secondary-container",
  "complexity-error": "bg-error-container text-on-error-container",
  "complexity-tertiary": "bg-tertiary-fixed text-on-tertiary-fixed",
  category: "bg-surface-container text-on-surface-variant",
};

export function Badge({
  children,
  variant = "category",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center font-label-caps text-label-caps px-2 py-1 rounded-full",
        variantClasses[variant],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </span>
  );
}
