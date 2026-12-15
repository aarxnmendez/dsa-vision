import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "success" | "ghost";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  fullWidth?: boolean;
  children: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "btn-3d border-2 border-edge bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container",
  secondary:
    "btn-3d border-2 border-edge bg-surface-container-lowest text-on-surface hover:bg-surface-container-low",
  success:
    "btn-3d border-2 border-edge bg-state-done text-state-ink hover:brightness-105",
  ghost:
    "border-2 border-transparent bg-transparent text-on-surface-variant transition-colors hover:bg-surface-container",
};

export function Button({
  variant = "primary",
  fullWidth = false,
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={[
        "font-body-lg text-body-lg font-extrabold rounded-2xl px-4 py-3 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50",
        variantClasses[variant],
        fullWidth ? "w-full" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </button>
  );
}
