"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { NewSessionDialog } from "@/components/attendance/new-session-dialog"
import { SessionsTable } from "@/components/attendance/sessions-table"
import { Plus, Calendar, Users, Clock } from "lucide-react"
import type { AttendanceSession } from "@/types/attendance"
import type { User } from "@/types/user"

// Mock data for demonstration
const mockSessions: AttendanceSession[] = [
  {
    id: "1",
    class: "10th",
    section: "A",
    subject: "Mathematics",
    date: "2024-01-15",
    startTime: "09:00",
    endTime: "09:45",
    status: "completed",
    uploadType: "photo",
    uploadUrl: "/classroom-photo.jpg",
    totalStudents: 30,
    presentCount: 28,
    absentCount: 2,
    lowConfidenceCount: 0,
    createdAt: "2024-01-15T09:00:00Z",
    updatedAt: "2024-01-15T09:45:00Z",
  },
  {
    id: "2",
    class: "9th",
    section: "B",
    subject: "Physics",
    date: "2024-01-15",
    startTime: "10:30",
    endTime: "11:15",
    status: "completed",
    uploadType: "video",
    uploadUrl: "/classroom-video.mp4",
    totalStudents: 27,
    presentCount: 25,
    absentCount: 1,
    lowConfidenceCount: 1,
    createdAt: "2024-01-15T10:30:00Z",
    updatedAt: "2024-01-15T11:15:00Z",
  },
  {
    id: "3",
    class: "11th",
    section: "C",
    subject: "Chemistry",
    date: "2024-01-15",
    startTime: "14:00",
    status: "in-progress",
    uploadType: "photo",
    totalStudents: 25,
    presentCount: 0,
    absentCount: 0,
    lowConfidenceCount: 0,
    createdAt: "2024-01-15T14:00:00Z",
    updatedAt: "2024-01-15T14:00:00Z",
  },
]

export default function AttendancePage() {
  const [user, setUser] = useState<User | null>(null)
  const [sessions, setSessions] = useState<AttendanceSession[]>(mockSessions)
  const [showNewSession, setShowNewSession] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (userData) {
      const parsedUser = JSON.parse(userData)
      if (parsedUser.role !== "teacher") {
        router.push("/dashboard")
        return
      }
      setUser(parsedUser)
    } else {
      router.push("/")
    }
  }, [router])

  const handleCreateSession = (sessionData: Omit<AttendanceSession, "id" | "createdAt" | "updatedAt">) => {
    const newSession: AttendanceSession = {
      ...sessionData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    setSessions((prev) => [newSession, ...prev])

    // Navigate to the new session
    router.push(`/dashboard/attendance/${newSession.id}`)
  }

  if (!user) return null

  const todaySessions = sessions.filter((session) => session.date === new Date().toISOString().split("T")[0])
  const inProgressSessions = sessions.filter((session) => session.status === "in-progress")
  const completedToday = todaySessions.filter((session) => session.status === "completed").length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Attendance Management</h1>
          <p className="text-muted-foreground">Track student attendance with AI-powered recognition</p>
        </div>
        <Button onClick={() => setShowNewSession(true)}>
          <Plus className="h-4 w-4" />
          New Session
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Sessions</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{todaySessions.length}</div>
            <p className="text-xs text-muted-foreground">{completedToday} completed</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">{inProgressSessions.length}</div>
            <p className="text-xs text-muted-foreground">Active sessions</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Attendance</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">87.5%</div>
            <p className="text-xs text-muted-foreground">This week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">245</div>
            <p className="text-xs text-muted-foreground">Across all classes</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Sessions</CardTitle>
          <CardDescription>View and manage your attendance sessions</CardDescription>
        </CardHeader>
        <CardContent>
          <SessionsTable sessions={sessions} />
        </CardContent>
      </Card>

      <NewSessionDialog open={showNewSession} onOpenChange={setShowNewSession} onCreate={handleCreateSession} />
    </div>
  )
}
