import { Card } from "@/components/ui/card";

export const SkeletonCard = () => {
  return (
    <Card className="overflow-hidden card-shadow">
      {/* Image skeleton */}
      <div className="relative w-full h-48 bg-muted animate-shimmer bg-gradient-to-r from-muted via-muted-foreground/10 to-muted bg-[length:1000px_100%]" />

      {/* Content skeleton */}
      <div className="p-4 space-y-3">
        {/* Title skeleton */}
        <div className="space-y-2">
          <div className="h-5 bg-muted rounded animate-shimmer bg-gradient-to-r from-muted via-muted-foreground/10 to-muted bg-[length:1000px_100%]" />
          <div className="h-5 bg-muted rounded w-3/4 animate-shimmer bg-gradient-to-r from-muted via-muted-foreground/10 to-muted bg-[length:1000px_100%]" />
        </div>

        {/* Summary skeleton */}
        <div className="space-y-2 pt-1">
          <div className="h-4 bg-muted rounded animate-shimmer bg-gradient-to-r from-muted via-muted-foreground/10 to-muted bg-[length:1000px_100%]" />
          <div className="h-4 bg-muted rounded animate-shimmer bg-gradient-to-r from-muted via-muted-foreground/10 to-muted bg-[length:1000px_100%]" />
          <div className="h-4 bg-muted rounded w-2/3 animate-shimmer bg-gradient-to-r from-muted via-muted-foreground/10 to-muted bg-[length:1000px_100%]" />
        </div>

        {/* Footer skeleton */}
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div className="h-3 bg-muted rounded w-24 animate-shimmer bg-gradient-to-r from-muted via-muted-foreground/10 to-muted bg-[length:1000px_100%]" />
          <div className="h-3 bg-muted rounded w-16 animate-shimmer bg-gradient-to-r from-muted via-muted-foreground/10 to-muted bg-[length:1000px_100%]" />
        </div>
      </div>
    </Card>
  );
};
