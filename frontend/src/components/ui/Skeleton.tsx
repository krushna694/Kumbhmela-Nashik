interface SkeletonProps {
  className?: string;
  rounded?: "sm" | "md" | "lg" | "full";
}

function Skeleton({ className = "", rounded = "md" }: SkeletonProps) {
  const radius = {
    sm: "rounded-sm",
    md: "rounded-md",
    lg: "rounded-xl",
    full: "rounded-full",
  };

  return (
    <div
      aria-hidden="true"
      className={`skeleton-shimmer bg-stone-200 ${radius[rounded]} ${className}`}
    />
  );
}

export function CardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-2xl border border-stone-200 bg-white p-4"
    >
      <Skeleton className="mb-4 h-48 w-full" rounded="lg" />
      <Skeleton className="mb-3 h-5 w-3/4" />
      <Skeleton className="mb-2 h-4 w-full" />
      <Skeleton className="mb-4 h-4 w-2/3" />
      <Skeleton className="h-10 w-32" rounded="lg" />
    </div>
  );
}

export default Skeleton;
