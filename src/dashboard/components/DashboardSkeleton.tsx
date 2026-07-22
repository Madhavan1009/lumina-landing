/** Premium loading skeleton shown briefly on first mount. */
export default function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="skeleton h-44 rounded-[24px]" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="skeleton h-40 rounded-[20px]" />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="skeleton h-52 rounded-[20px]" />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="skeleton h-64 rounded-[20px]" />
        ))}
      </div>
    </div>
  )
}
