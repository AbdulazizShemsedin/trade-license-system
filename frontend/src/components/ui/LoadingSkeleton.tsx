export default function LoadingSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-4 animate-pulse">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="glass-card p-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-surface-700" />
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-surface-700 rounded-lg w-3/4" />
              <div className="h-3 bg-surface-700 rounded-lg w-1/2" />
            </div>
            <div className="h-6 bg-surface-700 rounded-full w-20" />
          </div>
        </div>
      ))}
    </div>
  );
}
