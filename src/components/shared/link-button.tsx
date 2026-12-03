import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Props = ComponentProps<"a"> & { variant?: "primary" | "outline" };

export function LinkButton({ variant = "primary", className, ...props }: Props) {
  return (
    <a
      className={cn(
        "inline-flex min-h-12 items-center justify-center rounded-xl px-6 text-base font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        variant === "primary" && "bg-primary text-primary-foreground hover:bg-primary/90",
        variant === "outline" && "border border-border text-foreground hover:bg-accent",
        className,
      )}
      {...props}
    />
  );
}