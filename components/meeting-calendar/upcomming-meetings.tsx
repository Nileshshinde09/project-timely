"use client"

import { useState } from "react"
import { CalendarIcon, Clock, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import Link from "next/link"

// Mock data for upcoming meetings
const MOCK_MEETINGS = [
  {
    id: "1",
    title: "Weekly Team Sync",
    date: "2025-03-17",
    startTime: "10:00",
    endTime: "10:30",
    participants: [
      { name: "John Doe", email: "john@example.com", avatar: "" },
      { name: "Jane Smith", email: "jane@example.com", avatar: "" },
      { name: "Bob Johnson", email: "bob@example.com", avatar: "" },
    ],
    location: "Zoom",
  },
  {
    id: "2",
    title: "Project Kickoff",
    date: "2025-03-18",
    startTime: "14:00",
    endTime: "15:00",
    participants: [
      { name: "Alice Williams", email: "alice@example.com", avatar: "" },
      { name: "Charlie Brown", email: "charlie@example.com", avatar: "" },
    ],
    location: "Conference Room A",
  },
  {
    id: "3",
    title: "Client Presentation",
    date: "2025-03-19",
    startTime: "11:00",
    endTime: "12:00",
    participants: [
      { name: "David Miller", email: "david@example.com", avatar: "" },
      { name: "Emma Wilson", email: "emma@example.com", avatar: "" },
      { name: "Frank Thomas", email: "frank@example.com", avatar: "" },
      { name: "Grace Lee", email: "grace@example.com", avatar: "" },
    ],
    location: "Microsoft Teams",
  },
]

export function UpcomingMeetings() {
  const [meetings] = useState(MOCK_MEETINGS)

  // Function to get initials from name
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  // Function to format date
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = {
      weekday: "short",
      month: "short",
      day: "numeric",
    }
    return new Date(dateString).toLocaleDateString("en-US", options)
  }

  return (
    <div className="space-y-4">
      {meetings.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-muted-foreground">No upcoming meetings</p>
        </div>
      ) : (
        meetings.map((meeting) => (
          <Card key={meeting.id} className="overflow-hidden">
            <CardContent className="p-0">
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-medium">{meeting.title}</h3>
                  <Badge variant="outline">{meeting.location}</Badge>
                </div>

                <div className="flex items-center text-sm text-muted-foreground mb-2">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  <span>{formatDate(meeting.date)}</span>
                </div>

                <div className="flex items-center text-sm text-muted-foreground mb-3">
                  <Clock className="mr-2 h-4 w-4" />
                  <span>
                    {meeting.startTime} - {meeting.endTime}
                  </span>
                </div>

                <div className="flex items-center">
                  <div className="flex -space-x-2 mr-2">
                    {meeting.participants.slice(0, 3).map((participant, i) => (
                      <Avatar key={i} className="border-2 border-background h-6 w-6">
                        <AvatarFallback className="text-[10px]">{getInitials(participant.name)}</AvatarFallback>
                      </Avatar>
                    ))}
                    {meeting.participants.length > 3 && (
                      <Avatar className="border-2 border-background h-6 w-6">
                        <AvatarFallback className="text-[10px] bg-muted">
                          +{meeting.participants.length - 3}
                        </AvatarFallback>
                      </Avatar>
                    )}
                  </div>
                  <span className="text-xs text-muted-foreground">{meeting.participants.length} participants</span>
                </div>
              </div>

              <div className="bg-muted p-2 flex justify-end">
                <Button variant="ghost" size="sm" asChild>
                  <Link href={`/meetings/${meeting.id}`}>
                    View Details
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))
      )}

      <Button variant="outline" className="w-full" asChild>
        <Link href="/meetings">View All Meetings</Link>
      </Button>
    </div>
  )
}

