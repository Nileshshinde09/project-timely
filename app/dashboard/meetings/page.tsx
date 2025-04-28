import { Suspense } from "react"
import { CalendarWrapper } from "@/components/meeting-calendar/calendar-wrapper"
import { CalendarSkeleton } from "@/components/meeting-calendar/calendar-skeleton"

export default function MeetingsRoute() {
  return (
    <Suspense fallback={<CalendarSkeleton />}>
      <CalendarWrapper />
    </Suspense>
  )
}

