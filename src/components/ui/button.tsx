"use client";

import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-noir-accent focus-visible:ring-offset-2 focus-visible:ring-offset-noir-bg disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-noir-accent text-white hover:bg-violet-600 shadow-lg shadow-noir-accent/20",
        danger:
          "bg-noir-danger/90 text-white hover:bg-noir-danger shadow-lg shadow-noir-danger/20",
        grass:
          "bg-noir-grass/90 text-white hover:bg-green-500 shadow-lg shadow-noir-grass/20",
        outline:
          "border border-noir-border bg-transparent hover:bg-noir-surface text-zinc-300",
        ghost: "hover:bg-noir-surface text-zinc-400 hover:text-zinc-200",
      },
      size: {
        sm: "h-9 px-3 text-sm",
        md: "h-11 px-5 text-sm",
        lg: "h-12 px-6 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
);
Button.displayName = "Button";

export { Button, buttonVariants };
