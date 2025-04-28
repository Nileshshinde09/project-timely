"use client"

import { DialogFooter } from "@/components/ui/dialog"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import {
  ArrowLeft,
  Edit,
  Trash2,
  Lock,
  Unlock,
  Calendar,
  Mail,
  User,
  Shield,
  Clock,
  AlertTriangle,
  Key,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { toast } from "@/hooks/use-toast"
import { Skeleton } from "@/components/ui/skeleton"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

interface UserType {
  id: string
  name: string
  username: string
  email: string
  isAdmin: boolean
  isBlocked: boolean
  createdAt: string
  updatedAt: string
  accounts: any[]
  availability: any[]
  eventType: any[]
  sessions: {
    id: string
    expires: string
    sessionToken: string
  }[]
}

interface Log {
  id: string
  action: string
  details: string
  createdAt: string
  userId: string
  user: {
    id: string
    name: string
    email: string
  }
}

export default function UserProfilePage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [user, setUser] = useState<UserType | null>(null)
  const [logs, setLogs] = useState<Log[]>([])
  const [loading, setLoading] = useState(true)
  const [logsLoading, setLogsLoading] = useState(true)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)

  useEffect(() => {
    fetchUser()
    fetchUserLogs()
  }, [params.id])

  const fetchUser = async () => {
    setLoading(true)
    try {
      const response = await fetch(`/api/admin/users/${params.id}`)

      if (!response.ok) {
        throw new Error("Failed to fetch user")
      }

      const data = await response.json()
      setUser(data)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load user details",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const fetchUserLogs = async () => {
    setLogsLoading(true)
    try {
      // This is a placeholder - you might need to adjust the API endpoint
      // to filter logs by user ID
      const response = await fetch(`/api/admin/logs?userId=${params.id}`)

      if (!response.ok) {
        throw new Error("Failed to fetch user logs")
      }

      const data = await response.json()
      setLogs(data.logs || [])
    } catch (error) {
      console.error("Failed to load user logs", error)
      // Don't show toast for logs failure as it's not critical
    } finally {
      setLogsLoading(false)
    }
  }

  const deleteUser = async () => {
    try {
      const response = await fetch(`/api/admin/users/${params.id}`, {
        method: "DELETE",
      })

      if (!response.ok) {
        throw new Error("Failed to delete user")
      }

      toast({
        title: "Success",
        description: "User deleted successfully",
      })

      router.push("/admin/users")
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete user",
        variant: "destructive",
      })
    } finally {
      setDeleteDialogOpen(false)
    }
  }

  const toggleUserBlock = async () => {
    if (!user) return

    try {
      const endpoint = user.isBlocked ? `/api/admin/users/${user.id}/unblock` : `/api/admin/users/${user.id}/block`

      const response = await fetch(endpoint, {
        method: "POST",
      })

      if (!response.ok) {
        throw new Error(`Failed to ${user.isBlocked ? "unblock" : "block"} user`)
      }

      toast({
        title: "Success",
        description: `User ${user.isBlocked ? "unblocked" : "blocked"} successfully`,
      })

      fetchUser()
    } catch (error) {
      toast({
        title: "Error",
        description: `Failed to ${user.isBlocked ? "unblock" : "block"} user`,
        variant: "destructive",
      })
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto py-6 space-y-6">
        <div className="flex items-center gap-2 mb-6">
          <Button variant="outline" size="icon" disabled>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <Skeleton className="h-8 w-64" />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Skeleton className="h-[300px] w-full" />
          <Skeleton className="h-[300px] w-full" />
        </div>

        <Skeleton className="h-[400px] w-full" />
      </div>
    )
  }

  if (!user) {
    return (
      <div className="container mx-auto py-6">
        <div className="flex items-center gap-2 mb-6">
          <Button variant="outline" size="icon" asChild>
            <Link href="/admin/users">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <h1 className="text-3xl font-bold">User Not Found</h1>
        </div>

        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <AlertTriangle className="h-12 w-12 text-muted-foreground mb-4" />
            <h2 className="text-xl font-semibold mb-2">User not found</h2>
            <p className="text-muted-foreground mb-6">
              The user you are looking for does not exist or has been deleted.
            </p>
            <Button asChild>
              <Link href="/admin/users">Back to Users</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto py-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" asChild>
            <Link href="/admin/users">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <h1 className="text-3xl font-bold">User Profile</h1>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href={`/admin/users/${user.id}/edit`}>
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </Link>
          </Button>
          <Button variant={user.isBlocked ? "outline" : "secondary"} onClick={toggleUserBlock}>
            {user.isBlocked ? (
              <>
                <Unlock className="h-4 w-4 mr-2" />
                Unblock
              </>
            ) : (
              <>
                <Lock className="h-4 w-4 mr-2" />
                Block
              </>
            )}
          </Button>
          <Button variant="destructive" onClick={() => setDeleteDialogOpen(true)}>
            <Trash2 className="h-4 w-4 mr-2" />
            Delete
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>User Information</CardTitle>
            <CardDescription>Basic information about the user</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-muted rounded-md">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground">
                {user?.name ? user.name.charAt(0).toUpperCase() : <User className="h-6 w-6" />}
              </div>
              <div>
                <h3 className="font-semibold text-lg">{user?.name || "No name provided"}</h3>
                <div className="flex gap-2 mt-1">
                  {user.isAdmin && (
                    <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                      Admin
                    </Badge>
                  )}
                  {user.isBlocked ? (
                    <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                      Blocked
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      Active
                    </Badge>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">Email:</span>
                <span>{user.email}</span>
              </div>

              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">Username:</span>
                <span>{user.username || "Not set"}</span>
              </div>

              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">Created:</span>
                <span>{new Date(user.createdAt).toLocaleString()}</span>
              </div>

              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">Last Updated:</span>
                <span>{new Date(user.updatedAt).toLocaleString()}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Account Status</CardTitle>
            <CardDescription>Information about user's account status and sessions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">Admin Status:</span>
                </div>
                <Badge variant={user.isAdmin ? "default" : "outline"}>{user.isAdmin ? "Admin" : "Regular User"}</Badge>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Lock className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">Account Status:</span>
                </div>
                <Badge variant={user.isBlocked ? "destructive" : "success"}>
                  {user.isBlocked ? "Blocked" : "Active"}
                </Badge>
              </div>
            </div>

            <Separator />

            <div>
              <h4 className="font-medium mb-2">Active Sessions ({user.sessions.length})</h4>
              {user.sessions.length === 0 ? (
                <p className="text-sm text-muted-foreground">No active sessions</p>
              ) : (
                <div className="space-y-2 max-h-[150px] overflow-y-auto">
                  {user.sessions.map((session) => (
                    <div key={session.id} className="flex items-center justify-between p-2 bg-muted rounded-md text-sm">
                      <div className="flex items-center gap-2">
                        <Key className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium truncate max-w-[150px]">
                          {session.sessionToken.substring(0, 10)}...
                        </span>
                      </div>
                      <span>Expires: {new Date(session.expires).toLocaleDateString()}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="accounts">
        <TabsList className="grid grid-cols-3 w-full max-w-md">
          <TabsTrigger value="accounts">Accounts</TabsTrigger>
          <TabsTrigger value="availability">Availability</TabsTrigger>
          <TabsTrigger value="activity">Activity Logs</TabsTrigger>
        </TabsList>

        <TabsContent value="accounts" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Connected Accounts</CardTitle>
              <CardDescription>External accounts connected to this user</CardDescription>
            </CardHeader>
            <CardContent>
              {user.accounts.length === 0 ? (
                <div className="text-center py-6">
                  <p className="text-muted-foreground">No connected accounts found</p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Provider</TableHead>
                      <TableHead>Provider Account ID</TableHead>
                      <TableHead>Connected On</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {user.accounts.map((account) => (
                      <TableRow key={account.id}>
                        <TableCell className="font-medium capitalize">{account.provider}</TableCell>
                        <TableCell>{account.providerAccountId}</TableCell>
                        <TableCell>{new Date(account.createdAt).toLocaleDateString()}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="availability" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Availability Settings</CardTitle>
              <CardDescription>User's availability preferences for scheduling</CardDescription>
            </CardHeader>
            <CardContent>
              {user.availability.length === 0 ? (
                <div className="text-center py-6">
                  <p className="text-muted-foreground">No availability settings found</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Weekly schedule visualization */}
                  <div className="rounded-md border">
                    <div className="grid grid-cols-8 bg-muted">
                      <div className="p-3 text-center font-medium border-r">Time</div>
                      {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]?.map((day) => (
                        <div key={day} className="p-3 text-center font-medium border-r last:border-r-0">
                          {day?.substring(0, 3)}
                        </div>
                      ))}
                    </div>

                    {/* Time slots - generate hours from 8 AM to 8 PM */}
                    {Array.from({ length: 13 }).map((_, index) => {
                      const hour = index + 8 // Start from 8 AM
                      const hourFormatted = hour > 12 ? `${hour - 12} PM` : `${hour} AM`

                      return (
                        <div key={hour} className="grid grid-cols-8 border-t">
                          <div className="p-2 text-center text-sm border-r">{hourFormatted}</div>

                          {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((day) => {
                            // Find if user is available at this day and hour
                            const isAvailable = user.availability?.some((slot) => {
                              const slotDay = slot.day?.toLowerCase()
                              const dayMatches = slotDay === day?.toLowerCase()

                              if (!dayMatches) return false

                              // Parse start and end times (assuming format like "09:00" or "17:30")
                              const startHour = Number?.parseInt(slot.startTime?.split(":")[0])
                              const endHour = Number?.parseInt(slot.endTime?.split(":")[0])

                              // Check if current hour is within range
                              return hour >= startHour && hour < endHour
                            })

                            return (
                              <div
                                key={`${day}-${hour}`}
                                className={`p-2 text-center border-r last:border-r-0 ${
                                  isAvailable ? "bg-green-50" : ""
                                }`}
                              >
                                {isAvailable && (
                                  <div className="h-full w-full flex items-center justify-center">
                                    <div className="h-2 w-2 rounded-full bg-green-500"></div>
                                  </div>
                                )}
                              </div>
                            )
                          })}
                        </div>
                      )
                    })}
                  </div>

                  {/* Detailed availability list */}
                  <div>
                    <h3 className="text-lg font-medium mb-4">Detailed Availability</h3>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {user.availability.map((slot, index) => (
                        <div key={index} className="rounded-md border p-4">
                          <div className="font-medium mb-2 capitalize">{slot.day}</div>
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                              <div className="text-sm text-muted-foreground">From:</div>
                              <div className="font-medium">{slot.startTime}</div>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="text-sm text-muted-foreground">To:</div>
                              <div className="font-medium">{slot.endTime}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Legend */}
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="h-3 w-3 rounded-full bg-green-500"></div>
                    <span>Available</span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Activity Logs</CardTitle>
              <CardDescription>Recent user activity</CardDescription>
            </CardHeader>
            <CardContent>
              {logsLoading ? (
                <div className="space-y-2">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <Skeleton key={i} className="h-12 w-full" />
                  ))}
                </div>
              ) : logs.length === 0 ? (
                <div className="text-center py-6">
                  <p className="text-muted-foreground">No activity logs found</p>
                </div>
              ) : (
                <div className="space-y-4 max-h-[400px] overflow-y-auto">
                  {logs.map((log) => (
                    <div key={log.id} className="border rounded-md p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-medium">{log.action}</h4>
                        <span className="text-sm text-muted-foreground">
                          {new Date(log.createdAt).toLocaleString()}
                        </span>
                      </div>
                      <p className="text-sm">{log.details}</p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Delete User Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete User</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete {user?.name}? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="flex items-center p-4 border rounded-md bg-amber-50">
            <AlertTriangle className="h-5 w-5 text-amber-600 mr-2" />
            <p className="text-sm text-amber-800">This will permanently delete the user and all associated data.</p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={deleteUser}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

