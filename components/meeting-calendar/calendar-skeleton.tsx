import { Skeleton } from "@/components/ui/skeleton"

export function CalendarSkeleton() {
  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-center mb-4 px-4">
        <Skeleton className="h-8 w-32" />
        <div className="flex gap-2">
          <Skeleton className="h-9 w-32" />
          <Skeleton className="h-9 w-9 rounded-full" />
        </div>
      </div>

      <div className="bg-background rounded-lg border shadow-sm overflow-hidden">
        <div className="p-4 bg-primary/5 border-b flex justify-between">
          <div className="flex gap-2">
            <Skeleton className="h-9 w-20" />
            <div className="flex gap-1">
              <Skeleton className="h-9 w-9" />
              <Skeleton className="h-9 w-9" />
            </div>
          </div>
          <Skeleton className="h-8 w-40" />
          <div className="flex gap-2">
            <Skeleton className="h-9 w-20" />
            <Skeleton className="h-9 w-20" />
            <Skeleton className="h-9 w-20" />
          </div>
        </div>

        <div className="grid grid-cols-7">
          {Array(7)
            .fill(0)
            .map((_, i) => (
              <Skeleton key={i} className="h-8 m-1" />
            ))}
        </div>

        {Array(5)
          .fill(0)
          .map((_, weekIndex) => (
            <div key={weekIndex} className="grid grid-cols-7">
              {Array(7)
                .fill(0)
                .map((_, dayIndex) => (
                  <div key={dayIndex} className="min-h-[120px] border-r border-b p-1">
                    <Skeleton className="h-7 w-7 rounded-full mb-2" />
                    {Math.random() > 0.5 && <Skeleton className="h-5 w-full mb-1" />}
                    {Math.random() > 0.7 && <Skeleton className="h-5 w-full mb-1" />}
                  </div>
                ))}
            </div>
          ))}
      </div>
    </div>
  )
}

