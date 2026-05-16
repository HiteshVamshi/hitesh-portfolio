import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "focus-ring inline-flex items-center justify-center gap-2 rounded-xl text-sm font-semibold transition disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-accent px-4 py-2.5 text-slate-950 shadow-signal hover:-translate-y-0.5 hover:bg-accent/90",
        secondary:
          "border bg-surface/80 px-4 py-2.5 text-text hover:-translate-y-0.5 hover:border-accent/60 hover:bg-surface2",
        ghost: "px-3 py-2 text-muted hover:bg-surface2 hover:text-text",
        subtle: "bg-surface2 px-4 py-2.5 text-text hover:bg-surface"
      },
      size: {
        sm: "h-9 px-3",
        md: "h-11",
        icon: "h-10 w-10 p-0"
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "md"
    }
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  }
);

Button.displayName = "Button";
