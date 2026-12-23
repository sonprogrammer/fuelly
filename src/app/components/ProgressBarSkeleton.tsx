export function ProgressBarSkeleton() {
  return (
    <div className="animate-pulse space-y-2.5">
      <div className="h-4 w-16 rounded-full bg-muted" />
      <div className="h-7 w-24 rounded-full bg-muted" />
      <div className="h-4 w-20 rounded-full bg-muted" />
    </div>
  )
}
