import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { StudentAttendanceChart } from "@/components/analytics/student-attendance-chart"
import { Calendar, Clock, TrendingUp, AlertTriangle } from "lucide-react"

// Mock data for student attendance
const mockStudentData = {
  name: "John Doe",
  rollNo: "CS2021001",
  class: "CS-A",
  overallAttendance: 78.5,
  totalSessions: 120,
  attendedSessions: 94,
  subjects: [
    { name: "Mathematics", attendance: 85.2, sessions: 30, attended: 26 },
    { name: "Physics", attendance: 72.4, sessions: 25, attended: 18 },
    { name: "Chemistry", attendance: 80.0, sessions: 28, attended: 22 },
    { name: "Computer Science", attendance: 76.5, sessions: 37, attended: 28 },
  ],
  recentSessions: [
    { date: "2024-01-15", subject: "Mathematics", status: "present", time: "09:00 AM" },
    { date: "2024-01-14", subject: "Physics", status: "absent", time: "11:00 AM" },
    { date: "2024-01-13", subject: "Chemistry", status: "present", time: "02:00 PM" },
    { date: "2024-01-12", subject: "Computer Science", status: "present", time: "10:00 AM" },
    { date: "2024-01-11", subject: "Mathematics", status: "present", time: "09:00 AM" },
  ],
}

export default function MyAttendancePage() {
  const isDefaulter = mockStudentData.overallAttendance < 75

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">My Attendance</h1>
        <p className="text-muted-foreground">Track your attendance across all subjects and sessions</p>
      </div>

      {/* Overview Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overall Attendance</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockStudentData.overallAttendance}%</div>
            <div className="flex items-center space-x-2 mt-2">
              <Badge variant={isDefaulter ? "destructive" : "default"}>
                {isDefaulter ? "Defaulter" : "Good Standing"}
              </Badge>
              {isDefaulter && <AlertTriangle className="h-4 w-4 text-destructive" />}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Sessions</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockStudentData.totalSessions}</div>
            <p className="text-xs text-muted-foreground">Across all subjects</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sessions Attended</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockStudentData.attendedSessions}</div>
            <p className="text-xs text-muted-foreground">Out of {mockStudentData.totalSessions} total</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Class & Roll No</CardTitle>
            <div className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockStudentData.class}</div>
            <p className="text-xs text-muted-foreground">Roll: {mockStudentData.rollNo}</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid gap-6 lg:grid-cols-2">
        <StudentAttendanceChart />

        <Card>
          <CardHeader>
            <CardTitle>Subject-wise Attendance</CardTitle>
            <CardDescription>Your attendance percentage by subject</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {mockStudentData.subjects.map((subject) => (
              <div key={subject.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{subject.name}</span>
                  <span className="text-sm text-muted-foreground">
                    {subject.attendance}% ({subject.attended}/{subject.sessions})
                  </span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${subject.attendance >= 75 ? "bg-primary" : "bg-destructive"}`}
                    style={{ width: `${subject.attendance}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Recent Sessions */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Sessions</CardTitle>
          <CardDescription>Your attendance in the last 5 sessions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockStudentData.recentSessions.map((session, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="text-sm">
                    <p className="font-medium">{session.subject}</p>
                    <p className="text-muted-foreground">
                      {session.date} at {session.time}
                    </p>
                  </div>
                </div>
                <Badge variant={session.status === "present" ? "default" : "destructive"}>
                  {session.status === "present" ? "Present" : "Absent"}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
