"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, XCircle, AlertCircle } from "lucide-react"
import type { Student } from "@/types/student"
import type { AttendanceRecord } from "@/types/attendance"

interface AttendanceResultsProps {
  students: Student[]
  attendanceRecords: AttendanceRecord[]
  onUpdate: (studentId: string, status: "present" | "absent" | "low-confidence") => void
}

export function AttendanceResults({ students, attendanceRecords, onUpdate }: AttendanceResultsProps) {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  const getStatusIcon = (status: AttendanceRecord["status"]) => {
    switch (status) {
      case "present":
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case "absent":
        return <XCircle className="h-5 w-5 text-red-600" />
      case "low-confidence":
        return <AlertCircle className="h-5 w-5 text-yellow-600" />
    }
  }

  const getStatusColor = (status: AttendanceRecord["status"]) => {
    switch (status) {
      case "present":
        return "bg-green-100 text-green-800"
      case "absent":
        return "bg-red-100 text-red-800"
      case "low-confidence":
        return "bg-yellow-100 text-yellow-800"
    }
  }

  const presentStudents = attendanceRecords.filter((r) => r.status === "present")
  const lowConfidenceStudents = attendanceRecords.filter((r) => r.status === "low-confidence")
  const absentStudents = attendanceRecords.filter((r) => r.status === "absent")

  return (
    <div className="space-y-6">
      {/* Present Students */}
      {presentStudents.length > 0 && (
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <CheckCircle className="h-5 w-5 text-green-600" />
            <h3 className="text-lg font-medium text-green-700">Recognized & Present ({presentStudents.length})</h3>
          </div>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {presentStudents.map((record) => {
              const student = students.find((s) => s.id === record.studentId)
              if (!student) return null

              return (
                <Card key={record.id} className="border-green-200">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={student.photo || "/placeholder.svg"} alt={student.name} />
                        <AvatarFallback className="text-xs">{getInitials(student.name)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium truncate">{student.name}</div>
                        <div className="text-sm text-muted-foreground">{student.studentId}</div>
                        {record.confidence && (
                          <div className="text-xs text-green-600">
                            Confidence: {Math.round(record.confidence * 100)}%
                          </div>
                        )}
                      </div>
                      <div className="flex items-center space-x-1">
                        {getStatusIcon(record.status)}
                        <Badge className={getStatusColor(record.status)} variant="secondary">
                          Present
                        </Badge>
                      </div>
                    </div>
                    <div className="flex space-x-2 mt-3">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onUpdate(student.id, "low-confidence")}
                        className="flex-1"
                      >
                        Mark Uncertain
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onUpdate(student.id, "absent")}
                        className="flex-1"
                      >
                        Mark Absent
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      )}

      {/* Low Confidence Students */}
      {lowConfidenceStudents.length > 0 && (
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <AlertCircle className="h-5 w-5 text-yellow-600" />
            <h3 className="text-lg font-medium text-yellow-700">
              Low Confidence - Review Required ({lowConfidenceStudents.length})
            </h3>
          </div>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {lowConfidenceStudents.map((record) => {
              const student = students.find((s) => s.id === record.studentId)
              if (!student) return null

              return (
                <Card key={record.id} className="border-yellow-200">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={student.photo || "/placeholder.svg"} alt={student.name} />
                        <AvatarFallback className="text-xs">{getInitials(student.name)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium truncate">{student.name}</div>
                        <div className="text-sm text-muted-foreground">{student.studentId}</div>
                        {record.confidence && (
                          <div className="text-xs text-yellow-600">
                            Confidence: {Math.round(record.confidence * 100)}%
                          </div>
                        )}
                      </div>
                      <div className="flex items-center space-x-1">
                        {getStatusIcon(record.status)}
                        <Badge className={getStatusColor(record.status)} variant="secondary">
                          Uncertain
                        </Badge>
                      </div>
                    </div>
                    <div className="flex space-x-2 mt-3">
                      <Button
                        size="sm"
                        onClick={() => onUpdate(student.id, "present")}
                        className="flex-1 bg-green-600 hover:bg-green-700"
                      >
                        Mark Present
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onUpdate(student.id, "absent")}
                        className="flex-1"
                      >
                        Mark Absent
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      )}

      {/* Absent Students */}
      {absentStudents.length > 0 && (
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <XCircle className="h-5 w-5 text-red-600" />
            <h3 className="text-lg font-medium text-red-700">Not Detected - Absent ({absentStudents.length})</h3>
          </div>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {absentStudents.map((record) => {
              const student = students.find((s) => s.id === record.studentId)
              if (!student) return null

              return (
                <Card key={record.id} className="border-red-200">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={student.photo || "/placeholder.svg"} alt={student.name} />
                        <AvatarFallback className="text-xs">{getInitials(student.name)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium truncate">{student.name}</div>
                        <div className="text-sm text-muted-foreground">{student.studentId}</div>
                      </div>
                      <div className="flex items-center space-x-1">
                        {getStatusIcon(record.status)}
                        <Badge className={getStatusColor(record.status)} variant="secondary">
                          Absent
                        </Badge>
                      </div>
                    </div>
                    <div className="flex space-x-2 mt-3">
                      <Button
                        size="sm"
                        onClick={() => onUpdate(student.id, "present")}
                        className="flex-1 bg-green-600 hover:bg-green-700"
                      >
                        Mark Present
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onUpdate(student.id, "low-confidence")}
                        className="flex-1"
                      >
                        Mark Uncertain
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
