import { cva } from "class-variance-authority";
import { twMerge } from "tailwind-merge";
import type { ComponentProps } from "react";
const variants = cva(
  "inline-flex items-center justify-center gap-2.5 rounded-xl font-semibold transition-colors disabled:opacity-60",
  {
    variants: {
      variant: { default: "primary", outline: "outline-btn" },
      size: { default: "px-6 min-h-13 text-sm", sm: "px-4 min-h-11 text-sm" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);
export function buttonVariants(opts: Parameters<typeof variants>[0] = {}) {
  return twMerge(variants(opts));
}
export function Button({ className, ...props }: ComponentProps<"button">) {
  return <button className={buttonVariants({ className })} {...props} />;
}
