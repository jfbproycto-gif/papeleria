import { cn } from "@/lib/utils"

interface LoadingSkeletonProps {
  className?: string
  variant?: "text" | "card" | "table" | "stats"
}

export function LoadingSkeleton({ className, variant = "text" }: LoadingSkeletonProps) {
  const baseClasses = "animate-pulse bg-muted rounded"

  if (variant === "card") {
    return (
      <div className={cn("space-y-3", className)}>
        <div className={cn(baseClasses, "h-4 w-3/4")} />
        <div className={cn(baseClasses, "h-4 w-1/2")} />
        <div className={cn(baseClasses, "h-20 w-full")} />
      </div>
    )
  }

  if (variant === "table") {
    return (
      <div className={cn("space-y-2", className)}>
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex space-x-4">
            <div className={cn(baseClasses, "h-4 w-1/4")} />
            <div className={cn(baseClasses, "h-4 w-1/3")} />
            <div className={cn(baseClasses, "h-4 w-1/6")} />
            <div className={cn(baseClasses, "h-4 w-1/4")} />
          </div>
        ))}
      </div>
    )
  }

  if (variant === "stats") {
    return (
      <div className={cn("grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4", className)}>
        {[...Array(4)].map((_, i) => (
          <div key={i} className="p-6 border rounded-lg space-y-3">
            <div className={cn(baseClasses, "h-4 w-2/3")} />
            <div className={cn(baseClasses, "h-8 w-1/2")} />
            <div className={cn(baseClasses, "h-3 w-3/4")} />
          </div>
        ))}
      </div>
    )
  }

  return <div className={cn(baseClasses, "h-4 w-full", className)} />
}
