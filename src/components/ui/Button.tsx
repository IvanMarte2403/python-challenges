import { clsx } from "clsx";
import { Spinner } from "./Spinner";

type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  isLoading?: boolean;
  icon?: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-white hover:bg-accent-hover shadow-sm hover:shadow-md hover:shadow-accent-glow",
  secondary:
    "bg-bg-tertiary text-text-primary border border-border hover:bg-bg-hover",
  danger:
    "bg-transparent text-error border border-error/40 hover:bg-error/10",
  ghost:
    "bg-transparent text-text-secondary hover:text-text-primary hover:bg-bg-hover",
};

export function Button({
  variant = "secondary",
  isLoading = false,
  icon,
  children,
  className,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium",
        "transition-all duration-200 ease-out",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus",
        "active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none",
        "cursor-pointer",
        variantStyles[variant],
        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? <Spinner size="sm" /> : icon}
      {children}
    </button>
  );
}
