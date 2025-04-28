"use client"

import { useState } from "react"
import { MapPin, Search, MoreHorizontal, Edit, Trash, Copy, LinkIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import Link from "next/link"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

// Mock data for meetings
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
    status: "upcoming",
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
    status: "upcoming",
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
    status: "upcoming",
  },
  {
    id: "4",
    title: "Product Demo",
    date: "2025-03-20",
    startTime: "13:00",
    endTime: "14:00",
    participants: [
      { name: "Henry Adams", email: "henry@example.com", avatar: "" },
      { name: "Ivy Chen", email: "ivy@example.com", avatar: "" },
    ],
    location: "Google Meet",
    status: "upcoming",
  },
  {
    id: "5",
    title: "Sprint Planning",
    date: "2025-03-21",
    startTime: "09:00",
    endTime: "10:30",
    participants: [
      { name: "Jack Wilson", email: "jack@example.com", avatar: "" },
      { name: "Karen Lopez", email: "karen@example.com", avatar: "" },
      { name: "Leo Martin", email: "leo@example.com", avatar: "" },
    ],
    location: "Conference Room B",
    status: "upcoming",
  },
  {
    id: "6",
    title: "Quarterly Review",
    date: "2025-03-22",
    startTime: "15:00",
    endTime: "16:30",
    participants: [
      { name: "Mia Johnson", email: "mia@example.com", avatar: "" },
      { name: "Noah Williams", email: "noah@example.com", avatar: "" },
      { name: "Olivia Davis", email: "olivia@example.com", avatar: "" },
      { name: "Peter Smith", email: "peter@example.com", avatar: "" },
    ],
    location: "Zoom",
    status: "upcoming",
  },
]

export function MeetingList() {
  const [meetings, setMeetings] = useState(MOCK_MEETINGS)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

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

  // Filter meetings based on search query and status
  const filteredMeetings = meetings.filter((meeting) => {
    const matchesSearch = meeting.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || meeting.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row gap-4 justify-between">
        <div className="relative w-full md:w-64">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search meetings..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full md:w-40">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Meetings</SelectItem>
            <SelectItem value="upcoming">Upcoming</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[300px]">Meeting</TableHead>
              <TableHead>Date & Time</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Participants</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredMeetings.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center">
                  No meetings found.
                </TableCell>
              </TableRow>
            ) : (
              filteredMeetings.map((meeting) => (
                <TableRow key={meeting.id}>
                  <TableCell className="font-medium">
                    <Link href={`/meetings/${meeting.id}`} className="hover:underline">
                      {meeting.title}
                    </Link>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="text-sm">{formatDate(meeting.date)}</span>
                      <span className="text-xs text-muted-foreground">
                        {meeting.startTime} - {meeting.endTime}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="flex items-center w-fit gap-1">
                      <MapPin className="h-3 w-3" />
                      {meeting.location}
                    </Badge>
                  </TableCell>
                  <TableCell>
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
                      <span className="text-xs text-muted-foreground">{meeting.participants.length}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Open menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem asChild>
                          <Link href={`/meetings/${meeting.id}`}>
                            <LinkIcon className="mr-2 h-4 w-4" />
                            View Details
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit Meeting
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Copy className="mr-2 h-4 w-4" />
                          Duplicate
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">
                          <Trash className="mr-2 h-4 w-4" />
                          Cancel Meeting
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

