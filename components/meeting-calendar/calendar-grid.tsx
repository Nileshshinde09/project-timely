import { format, isSameMonth, isSameDay } from "date-fns"
import { CalendarEvent } from "./calendar-event"
import { cn } from "@/lib/utils"

type ViewType = "month" | "week" | "day"

interface CalendarGridProps {
  days: Date[]
  events: Record<string, any[]>
  currentDate: Date
  viewType: ViewType
}

export function CalendarGrid({ days, events, currentDate, viewType }: CalendarGridProps) {
  const dateFormat = "d"
  const rows = []
  let daysInWeek = []

  // Create day headers (Mon, Tue, etc.)
  const dayHeaders = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day, i) => (
    <div key={i} className="text-sm font-medium text-center py-2 border-b">
      {day}
    </div>
  ))

  // For day view, we need a different layout
  if (viewType === "day") {
    const day = days[0]
    const dateKey = format(day, "yyyy-MM-dd")
    const dayEvents = events[dateKey] || []

    return (
      <div className="bg-background">
        <div className="min-h-[600px] p-4">
          <div className="text-lg font-medium mb-4">{format(day, "EEEE, MMMM d, yyyy")}</div>
          {dayEvents.length === 0 ? (
            <div className="text-center text-muted-foreground py-8">No events scheduled for this day</div>
          ) : (
            <div className="space-y-2">
              {dayEvents.map((event, idx) => (
                <div key={idx} className="p-2 border rounded-md">
                  <CalendarEvent event={event} expanded />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    )
  }

  // For month and week views
  days.forEach((day, i) => {
    const formattedDate = format(day, dateFormat)
    const dateKey = format(day, "yyyy-MM-dd")
    const dayEvents = events[dateKey] || []
    const isCurrentMonth = isSameMonth(day, currentDate)
    const isToday = isSameDay(day, new Date())

    // For week view, we always show all days
    const shouldShow = viewType === "week" ? true : isCurrentMonth

    daysInWeek.push(
      <div
        key={i}
        className={cn(
          "min-h-[120px] border-r border-b p-1 relative",
          !shouldShow && "bg-muted/20",
          !shouldShow && "opacity-50",
          isToday && "bg-primary/5",
        )}
      >
        <div
          className={cn(
            "text-sm font-medium h-7 w-7 flex items-center justify-center rounded-full mb-1",
            isToday && "bg-primary text-primary-foreground",
          )}
        >
          {formattedDate}
        </div>
        <div className="space-y-1 max-h-[calc(100%-28px)] overflow-y-auto">
          {dayEvents.map((event, idx) => (
            <CalendarEvent key={idx} event={event} />
          ))}
        </div>
      </div>,
    )

    if ((i + 1) % 7 === 0 || i === days.length - 1) {
      rows.push(
        <div key={i} className="grid grid-cols-7">
          {daysInWeek}
        </div>,
      )
      daysInWeek = []
    }
  })

  return (
    <div className="bg-background">
      <div className="grid grid-cols-7">{dayHeaders}</div>
      {rows}
    </div>
  )
}

