"use client"

import { useState } from "react"
import {
  CalendarIcon,
  Clock,
  Users,
  MapPin,
  LinkIcon,
  FileText,
  MessageSquare,
  CheckCircle,
  AlertCircle,
  Video,
  Paperclip,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"



// Mock data for a single meeting
const MOCK_MEETING = {
  id: "1",
  title: "Weekly Team Sync",
  description:
    "Discuss project progress, blockers, and upcoming tasks for the week. Each team member will provide a brief update on their work.",
  date: "2025-03-17",
  startTime: "10:00",
  endTime: "10:30",
  participants: [
    { name: "John Doe", email: "john@example.com", avatar: "", role: "Organizer", status: "confirmed" },
    { name: "Jane Smith", email: "jane@example.com", avatar: "", role: "Attendee", status: "confirmed" },
    { name: "Bob Johnson", email: "bob@example.com", avatar: "", role: "Attendee", status: "pending" },
    { name: "Alice Williams", email: "alice@example.com", avatar: "", role: "Attendee", status: "confirmed" },
  ],
  location: "Zoom",
  meetingLink: "https://zoom.us/j/123456789",
  agenda: ["Team updates (15 min)", "Blockers discussion (5 min)", "Next steps and action items (10 min)"],
  notes:
    "Please come prepared with your weekly updates. If you have any specific topics to discuss, please add them to the agenda beforehand.",
  attachments: [
    { name: "Project Timeline.pdf", size: "2.4 MB", type: "pdf" },
    { name: "Meeting Agenda.docx", size: "1.1 MB", type: "docx" },
  ],
  status: "upcoming",
  isRecurring: true,
  recurringPattern: "weekly",
}

export function MeetingDetail({ id }: { id: string }) {
  const [meeting, setMeeting] = useState(MOCK_MEETING)
  const [note, setNote] = useState("")
const {toast} =useToast()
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
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }
    return new Date(dateString).toLocaleDateString("en-US", options)
  }

  // Function to handle adding a note
  const handleAddNote = () => {
    if (note.trim()) {
      toast({
        title: "Note Added",
        description: "Your note has been added to the meeting.",
      })
      setNote("")
    }
  }

  // Function to copy meeting link
  const copyMeetingLink = () => {
    navigator.clipboard.writeText(meeting.meetingLink)
    toast({
      title: "Link Copied",
      description: "Meeting link copied to clipboard.",
    })
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-8">
        <Card>
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-2xl">{meeting.title}</CardTitle>
                <CardDescription className="mt-2">
                  {meeting.isRecurring && (
                    <Badge variant="outline" className="mr-2">
                      Recurring ({meeting.recurringPattern})
                    </Badge>
                  )}
                  <Badge variant="secondary">{meeting.status.charAt(0).toUpperCase() + meeting.status.slice(1)}</Badge>
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start">
                <CalendarIcon className="mr-2 h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <h3 className="font-medium">Date</h3>
                  <p className="text-muted-foreground">{formatDate(meeting.date)}</p>
                </div>
              </div>

              <div className="flex items-start">
                <Clock className="mr-2 h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <h3 className="font-medium">Time</h3>
                  <p className="text-muted-foreground">
                    {meeting.startTime} - {meeting.endTime}
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <MapPin className="mr-2 h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <h3 className="font-medium">Location</h3>
                  <p className="text-muted-foreground">{meeting.location}</p>
                </div>
              </div>

              <div className="flex items-start">
                <LinkIcon className="mr-2 h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <h3 className="font-medium">Meeting Link</h3>
                  <div className="flex items-center gap-2">
                    <p className="text-muted-foreground truncate max-w-[200px]">{meeting.meetingLink}</p>
                    <Button variant="ghost" size="sm" onClick={copyMeetingLink}>
                      Copy
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="font-medium mb-2">Description</h3>
              <p className="text-muted-foreground">{meeting.description}</p>
            </div>

            <Separator />

            <div>
              <h3 className="font-medium mb-2">Agenda</h3>
              <ul className="list-disc list-inside space-y-1">
                {meeting.agenda.map((item, index) => (
                  <li key={index} className="text-muted-foreground">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="notes">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="notes">Notes</TabsTrigger>
            <TabsTrigger value="attachments">Attachments</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
          </TabsList>

          <TabsContent value="notes" className="space-y-4 mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Meeting Notes</CardTitle>
                <CardDescription>Add notes, action items, and decisions from the meeting</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 border rounded-md bg-muted/50">
                    <p className="text-sm text-muted-foreground">{meeting.notes}</p>
                  </div>

                  <div className="space-y-2">
                    <Textarea
                      placeholder="Add a note..."
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      className="min-h-[100px]"
                    />
                    <Button onClick={handleAddNote}>Add Note</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="attachments" className="space-y-4 mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Attachments</CardTitle>
                <CardDescription>Files and documents related to this meeting</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {meeting.attachments.map((file, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-md">
                      <div className="flex items-center">
                        <Paperclip className="h-5 w-5 mr-2 text-muted-foreground" />
                        <div>
                          <p className="font-medium">{file.name}</p>
                          <p className="text-xs text-muted-foreground">{file.size}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        Download
                      </Button>
                    </div>
                  ))}

                  <Button variant="outline" className="w-full mt-4">
                    <Paperclip className="mr-2 h-4 w-4" />
                    Add Attachment
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="activity" className="space-y-4 mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Activity Log</CardTitle>
                <CardDescription>Recent activity related to this meeting</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                    <div>
                      <p className="font-medium">Meeting created</p>
                      <p className="text-xs text-muted-foreground">Mar 15, 2025 at 09:30 AM</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Users className="h-5 w-5 text-blue-500 mt-0.5" />
                    <div>
                      <p className="font-medium">Jane Smith accepted the invitation</p>
                      <p className="text-xs text-muted-foreground">Mar 15, 2025 at 10:15 AM</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Users className="h-5 w-5 text-blue-500 mt-0.5" />
                    <div>
                      <p className="font-medium">Alice Williams accepted the invitation</p>
                      <p className="text-xs text-muted-foreground">Mar 15, 2025 at 11:05 AM</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <AlertCircle className="h-5 w-5 text-amber-500 mt-0.5" />
                    <div>
                      <p className="font-medium">Bob Johnson has not responded yet</p>
                      <p className="text-xs text-muted-foreground">Invitation sent Mar 15, 2025</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <div className="lg:col-span-1 space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Participants</CardTitle>
            <CardDescription>{meeting.participants.length} people attending</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {meeting.participants.map((participant, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Avatar>
                      <AvatarFallback>{getInitials(participant.name)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{participant.name}</p>
                      <p className="text-xs text-muted-foreground">{participant.email}</p>
                    </div>
                  </div>
                  <Badge variant={participant.status === "confirmed" ? "outline" : "secondary"}>
                    {participant.status === "confirmed" ? "Confirmed" : "Pending"}
                  </Badge>
                </div>
              ))}

              <Button variant="outline" className="w-full mt-2">
                <Users className="mr-2 h-4 w-4" />
                Add Participants
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button variant="outline" className="w-full justify-start">
              <Video className="mr-2 h-4 w-4" />
              Join Meeting
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <MessageSquare className="mr-2 h-4 w-4" />
              Send Message to All
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <FileText className="mr-2 h-4 w-4" />
              Generate Meeting Minutes
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

