import * as React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "success" | "warning" | "info" | "danger" | "dark";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const styles: Record<NonNullable<BadgeProps["variant"]>, string> = {
    default: "bg-amber-100 text-amber-900 border-amber-300/70",
    success: "bg-emerald-100 text-emerald-800 border-emerald-300/70",
    warning: "bg-orange-100 text-orange-800 border-orange-300/70",
    info: "bg-blue-100 text-blue-800 border-blue-300/70",
    danger: "bg-red-100 text-red-800 border-red-300/70",
    dark: "bg-slate-900 text-amber-300 border-slate-700",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-wide",
        styles[variant],
        className
      )}
      {...props}
    />
  );
}
