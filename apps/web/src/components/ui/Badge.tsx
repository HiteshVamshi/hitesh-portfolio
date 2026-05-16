import { cn } from "@/lib/utils";

type BadgeProps = {
  children: React.ReactNode;
  tone?: "accent" | "green" | "violet" | "neutral" | "warning";
  className?: string;
};

const tones = {
  accent: "border-accent/30 bg-accent/10 text-accent",
  green: "border-accent3/30 bg-accent3/10 text-accent3",
  violet: "border-accent2/30 bg-accent2/10 text-accent2",
  neutral: "border-border bg-surface2 text-muted",
  warning: "border-warning/30 bg-warning/10 text-warning"
};

export function Badge({ children, tone = "neutral", className }: BadgeProps) {
  return (
    <span className={cn("inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium", tones[tone], className)}>
      {children}
    </span>
  );
}
