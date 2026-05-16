import { cn } from "@/lib/utils";

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("bento rounded-2xl p-5 md:p-6", className)}>{children}</div>;
}
