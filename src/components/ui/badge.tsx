import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-brand-500 text-white",
        secondary: "bg-dark-100 text-dark-700 dark:bg-dark-600 dark:text-dark-50",
        destructive: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-100",
        outline: "border border-brand-500 text-brand-500",
        success: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-100",
        warning: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-100",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
