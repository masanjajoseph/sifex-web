import { cn } from "@/lib/cn";

function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-dark-100 dark:bg-dark-600", className)}
      {...props}
    />
  );
}

export { Skeleton };
