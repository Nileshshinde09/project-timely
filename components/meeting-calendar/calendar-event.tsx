import { format, fromUnixTime } from "date-fns"
import { Video } from "lucide-react"
import { CancelMeetingAction } from "@/app/actions/event"
import { SubmitButton } from "@/components/create-event-submit-button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface CalendarEventProps {
  event: any
  expanded?: boolean
}

export function CalendarEvent({ event, expanded = false }: CalendarEventProps) {
  const startTime = fromUnixTime((event?.when as { startTime: number }).startTime)
  const endTime = fromUnixTime((event?.when as { endTime: number })?.endTime)

  // If expanded is true, show full event details
  if (expanded) {
    return (
      <div className="space-y-2">
        <h3 className="font-medium">{event?.title}</h3>
        <p className="text-sm text-muted-foreground">
          {format(startTime, "h:mm a")} - {format(endTime, "h:mm a")}
        </p>

        {event?.participants && event.participants.length > 0 && (
          <div className="text-sm">
            <span className="text-muted-foreground">With: </span>
            {event.participants.map((p: any, i: number) => (
              <span key={i}>
                {p.name}
                {i < event.participants.length - 1 ? ", " : ""}
              </span>
            ))}
          </div>
        )}

        {(event?.conferencing as { details?: { url: string } })?.details?.url && (
          <div className="flex items-center mt-2">
            <Video className="size-4 mr-2 text-primary" />
            <a
              className="text-sm text-primary underline underline-offset-2"
              target="_blank"
              href={(event?.conferencing as { details: { url: string } })?.details.url}
              rel="noreferrer"
            >
              Join Meeting
            </a>
          </div>
        )}

        <form action={CancelMeetingAction} className="mt-3">
          <input type="hidden" name="eventId" value={event?.id} />
          <SubmitButton text="Cancel Meeting" variant="destructive" className="w-full" />
        </form>
      </div>
    )
  }

  // Default compact view with tooltip
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="text-xs bg-primary/10 hover:bg-primary/20 border-l-4 border-primary rounded p-1 cursor-pointer truncate transition-colors">
            <div className="font-medium">
              {format(startTime, "h:mm a")} - {event?.title}
            </div>
          </div>
        </TooltipTrigger>
        <TooltipContent side="right" className="w-72 p-0">
          <div className="bg-popover rounded-md shadow-md p-3">
            <h3 className="font-medium text-sm">{event?.title}</h3>
            <p className="text-xs text-muted-foreground mt-1">{format(startTime, "EEE, MMM d, yyyy")}</p>
            <p className="text-xs text-muted-foreground">
              {format(startTime, "h:mm a")} - {format(endTime, "h:mm a")}
            </p>

            {(event?.conferencing as { details?: { url: string } })?.details?.url && (
              <div className="flex items-center mt-2">
                <Video className="size-3 mr-1 text-primary" />
                <a
                  className="text-xs text-primary underline underline-offset-2"
                  target="_blank"
                  href={(event?.conferencing as { details: { url: string } })?.details.url}
                  rel="noreferrer"
                >
                  Join Meeting
                </a>
              </div>
            )}

            <form action={CancelMeetingAction} className="mt-3">
              <input type="hidden" name="eventId" value={event?.id} />
              <SubmitButton text="Cancel" variant="destructive" className="w-full text-xs h-7" />
            </form>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

