"use client"

import { useState, useEffect } from "react"
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  startOfDay,
  endOfDay,
} from "date-fns"
import { CalendarHeader } from "./calendar-header"
import { CalendarGrid } from "./calendar-grid"
import { EmptyState } from "@/components/empty-state"
import { Button } from "@/components/ui/button"
import { CalendarIcon, ChevronDown } from "lucide-react"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { ModeToggle } from "../ui/toggle-mode"

type ViewType = "month" | "week" | "day"

export function CalendarWrapper() {
  const [currentDate, setCurrentDate] = useState<Date>(new Date())
  const [viewType, setViewType] = useState<ViewType>("month")
  const [events, setEvents] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [eventsByDate, setEventsByDate] = useState<Record<string, any[]>>({})

  // Fetch all events
  useEffect(() => {
    async function fetchEvents() {
      setIsLoading(true)
      try {
        const response = await fetch("/api/meetings")
        const data = await response.json()
        setEvents(data)

        // Group events by date
        const groupedEvents: Record<string, any[]> = {}
        data.forEach((event: any) => {
          const startTime = new Date((event?.when as { startTime: number }).startTime * 1000)
          const dateKey = format(startTime, "yyyy-MM-dd")

          if (!groupedEvents[dateKey]) {
            groupedEvents[dateKey] = []
          }

          groupedEvents[dateKey].push(event)
        })

        setEventsByDate(groupedEvents)
      } catch (error) {
        console.error("Error fetching events:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchEvents()
  }, [])

  // Navigation functions
  const goToNextPeriod = () => {
    if (viewType === "month") {
      setCurrentDate(addMonths(currentDate, 1))
    } else if (viewType === "week") {
      setCurrentDate(addDays(currentDate, 7))
    } else {
      setCurrentDate(addDays(currentDate, 1))
    }
  }

  const goToPrevPeriod = () => {
    if (viewType === "month") {
      setCurrentDate(subMonths(currentDate, 1))
    } else if (viewType === "week") {
      setCurrentDate(addDays(currentDate, -7))
    } else {
      setCurrentDate(addDays(currentDate, -1))
    }
  }

  const goToToday = () => {
    setCurrentDate(new Date())
  }

  // Calculate days to display based on view type
  const getDaysToDisplay = () => {
    if (viewType === "month") {
      const monthStart = startOfMonth(currentDate)
      const monthEnd = endOfMonth(currentDate)
      const startDate = startOfWeek(monthStart)
      // Create calendar days array (6 weeks to ensure we cover the month)
      return Array.from({ length: 42 }, (_, i) => addDays(startDate, i))
    } else if (viewType === "week") {
      const weekStart = startOfWeek(currentDate)
      return Array.from({ length: 7 }, (_, i) => addDays(weekStart, i))
    } else {
      // Day view just returns the current day
      return [currentDate]
    }
  }

  // Count total meetings in current period
  const getTotalMeetings = () => {
    if (viewType === "month") {
      const monthStart = startOfMonth(currentDate)
      const monthEnd = endOfMonth(currentDate)

      return events.filter((event) => {
        const eventDate = new Date((event?.when as { startTime: number }).startTime * 1000)
        return eventDate >= monthStart && eventDate <= monthEnd
      }).length
    } else if (viewType === "week") {
      const weekStart = startOfWeek(currentDate)
      const weekEnd = endOfWeek(currentDate)

      return events.filter((event) => {
        const eventDate = new Date((event?.when as { startTime: number }).startTime * 1000)
        return eventDate >= weekStart && eventDate <= weekEnd
      }).length
    } else {
      const dayStart = startOfDay(currentDate)
      const dayEnd = endOfDay(currentDate)

      return events.filter((event) => {
        const eventDate = new Date((event?.when as { startTime: number }).startTime * 1000)
        return eventDate >= dayStart && eventDate <= dayEnd
      }).length
    }
  }

  const days = getDaysToDisplay()
  const totalMeetings = getTotalMeetings()

  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-center mb-4 px-4">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold">Calendar</h1>
          <Badge variant="outline" className="ml-2">
            {totalMeetings} {totalMeetings === 1 ? "meeting" : "meetings"}
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="flex items-center gap-2">
                <CalendarIcon className="h-4 w-4" />
                {format(currentDate, "MMMM yyyy")}
                <ChevronDown className="h-4 w-4" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="end">
              <Calendar
                mode="single"
                selected={currentDate}
                onSelect={(date) => date && setCurrentDate(date)}
                initialFocus
              />
            </PopoverContent>
          </Popover>
          <ModeToggle />
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      ) : events.length === 0 ? (
        <EmptyState
          title="No meetings found"
          description="You don't have any meetings yet."
          buttonText="Create a new event type"
          href="/dashboard/new"
        />
      ) : (
        <Tabs value={viewType} onValueChange={(value) => setViewType(value as ViewType)} className="w-full">
          <div className="bg-background rounded-lg border shadow-sm overflow-hidden">
            <CalendarHeader
              currentDate={currentDate}
              viewType={viewType}
              onPrevious={goToPrevPeriod}
              onNext={goToNextPeriod}
              onToday={goToToday}
              onViewChange={setViewType}
            />
            <TabsContent value="month" className="mt-0">
              <CalendarGrid days={days} events={eventsByDate} currentDate={currentDate} viewType="month" />
            </TabsContent>
            <TabsContent value="week" className="mt-0">
              <CalendarGrid days={days} events={eventsByDate} currentDate={currentDate} viewType="week" />
            </TabsContent>
            <TabsContent value="day" className="mt-0">
              <CalendarGrid days={days} events={eventsByDate} currentDate={currentDate} viewType="day" />
            </TabsContent>
          </div>
        </Tabs>
      )}
    </div>
  )
}

