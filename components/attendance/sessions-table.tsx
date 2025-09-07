"use client"

import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Eye, Clock, CheckCircle, XCircle } from "lucide-react"
import { useRouter } from "next/navigation"
import type { AttendanceSession } from "@/types/attendance"

interface SessionsTableProps {
  sessions: AttendanceSession[]
}

export function SessionsTable({ sessions }: SessionsTableProps) {
  const router = useRouter()

  const getStatusIcon = (status: AttendanceSession["status"]) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "in-progress":
        return <Clock className="h-4 w-4 text-yellow-600" />
      case "cancelled":
        return <XCircle className="h-4 w-4 text-red-600" />
      default:
        return null
    }
  }

  const getStatusColor = (status: AttendanceSession["status"]) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "in-progress":
        return "bg-yellow-100 text-yellow-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Session Details</TableHead>
            <TableHead>Date & Time</TableHead>
            <TableHead>Upload Type</TableHead>
            <TableHead>Attendance</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sessions.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                No sessions found. Create a new session to get started.
              </TableCell>
            </TableRow>
          ) : (
            sessions.map((session) => (
              <TableRow key={session.id}>
                <TableCell>
                  <div>
                    <div className="font-medium">
                      {session.class} - {session.section}
                    </div>
                    <div className="text-sm text-muted-foreground">{session.subject}</div>
                  </div>
                </TableCell>
                <TableCell>
                  <div>
                    <div className="font-medium">{session.date}</div>
                    <div className="text-sm text-muted-foreground">
                      {session.startTime}
                      {session.endTime && ` - ${session.endTime}`}
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="capitalize">
                    {session.uploadType}
                  </Badge>
                </TableCell>
                <TableCell>
                  {session.status === "completed" ? (
                    <div className="text-sm">
                      <div className="text-green-600 font-medium">{session.presentCount} Present</div>
                      <div className="text-red-600">{session.absentCount} Absent</div>
                      {session.lowConfidenceCount > 0 && (
                        <div className="text-yellow-600">{session.lowConfidenceCount} Low Confidence</div>
                      )}
                    </div>
                  ) : (
                    <div className="text-sm text-muted-foreground">{session.totalStudents} students</div>
                  )}
                </TableCell>
                <TableCell>
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(session.status)}
                    <Badge className={getStatusColor(session.status)} variant="secondary">
                      {session.status}
                    </Badge>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm" onClick={() => router.push(`/dashboard/attendance/${session.id}`)}>
                    <Eye className="h-4 w-4" />
                    View
                  </Button>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}
