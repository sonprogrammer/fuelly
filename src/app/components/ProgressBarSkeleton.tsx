export function ProgressBarSkeleton() {
  return (
    <div className="bg-card rounded-card p-5 animate-pulse">
            <div className="flex items-center justify-between mb-5">
                <div className="w-20 h-4 bg-muted rounded" />
                <div className="w-8 h-8 bg-muted rounded-lg" />
            </div>

            <div className="w-24 h-7 bg-muted rounded mb-3" />
            <div className="w-full h-2 bg-muted rounded-full mb-3" />
            <div className="w-32 h-3 bg-muted rounded" />
        </div>
  )
}