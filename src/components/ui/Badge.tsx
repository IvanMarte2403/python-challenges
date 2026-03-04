import { clsx } from "clsx";
import type { Difficulty } from "@/types/exercise";

type BadgeVariant = Difficulty | "success" | "error";

interface BadgeProps {
  variant: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  beginner: "bg-success/15 text-success border-success/25",
  easy: "bg-warning/15 text-warning border-warning/25",
  medium: "bg-accent/15 text-accent border-accent/25",
  success: "bg-success/15 text-success border-success/25",
  error: "bg-error/15 text-error border-error/25",
};

export function Badge({ variant, children, className }: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
