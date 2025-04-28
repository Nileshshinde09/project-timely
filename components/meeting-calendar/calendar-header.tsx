"use client"

import { format } from "date-fns"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

type ViewType = "month" | "week" | "day"

interface CalendarHeaderProps {
  currentDate: Date
  viewType: ViewType
  onPrevious: () => void
  onNext: () => void
  onToday: () => void
  onViewChange: (view: ViewType) => void
}

export function CalendarHeader({
  currentDate,
  viewType,
  onPrevious,
  onNext,
  onToday,
  onViewChange,
}: CalendarHeaderProps) {
  // Format the header text based on view type
  const getHeaderText = () => {
    if (viewType === "month") {
      return format(currentDate, "MMMM yyyy")
    } else if (viewType === "week") {
      return `Week of ${format(currentDate, "MMM d, yyyy")}`
    } else {
      return format(currentDate, "EEEE, MMMM d, yyyy")
    }
  }

  return (
    <div className="flex items-center justify-between p-4 bg-primary/5 border-b">
      <div className="flex gap-2">
        <Button variant="outline" size="sm" onClick={onToday}>
          Today
        </Button>
        <div className="flex">
          <Button variant="ghost" size="icon" className="h-9 w-9" onClick={onPrevious}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-9 w-9" onClick={onNext}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <h2 className="text-xl font-semibold">{getHeaderText()}</h2>
      <div className="flex gap-2">
        <Button variant={viewType === "month" ? "outline" : "ghost"} size="sm" onClick={() => onViewChange("month")}>
          Month
        </Button>
        <Button variant={viewType === "week" ? "outline" : "ghost"} size="sm" onClick={() => onViewChange("week")}>
          Week
        </Button>
        <Button variant={viewType === "day" ? "outline" : "ghost"} size="sm" onClick={() => onViewChange("day")}>
          Day
        </Button>
      </div>
    </div>
  )
}

