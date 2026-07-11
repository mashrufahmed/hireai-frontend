import { cn } from "@/lib/utils";

export function ScorePill({
  score,
  className,
  size = "sm",
}: {
  score: number;
  className?: string;
  size?: "sm" | "md";
}) {
  const tone =
    score >= 90
      ? "bg-success/10 text-success ring-success/20"
      : score >= 75
        ? "bg-primary/10 text-primary ring-primary/20"
        : score >= 60
          ? "bg-warning/15 text-warning-foreground ring-warning/30"
          : "bg-destructive/10 text-destructive ring-destructive/20";

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md font-mono font-bold ring-1 ring-inset tabular-nums",
        size === "sm" ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs",
        tone,
        className,
      )}
    >
      {score}%
    </span>
  );
}
