"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileUploadArea } from "@/components/attendance/file-upload-area"
import { AttendanceResults } from "@/components/attendance/attendance-results"
import { ArrowLeft, Upload, Camera, Video, CheckCircle } from "lucide-react"
import type { AttendanceSession, AttendanceRecord, AIDetectionResult } from "@/types/attendance"
import type { Student } from "@/types/student"
import type { User } from "@/types/user"
import { useToast } from "@/hooks/use-toast"

// Mock data
const mockStudents: Student[] = [
  {
    id: "1",
    studentId: "STU001",
    rollNo: "001",
    name: "Alice Johnson",
    class: "10th",
    section: "A",
    email: "alice.johnson@school.edu",
    phone: "+1234567890",
    photo: "/diverse-student-portraits.png",
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-01-15T10:00:00Z",
  },
  {
    id: "2",
    studentId: "STU002",
    rollNo: "002",
    name: "Bob Smith",
    class: "10th",
    section: "A",
    email: "bob.smith@school.edu",
    phone: "+1234567891",
    photo: "/diverse-student-portraits.png",
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-01-15T10:00:00Z",
  },
  {
    id: "3",
    studentId: "STU003",
    rollNo: "003",
    name: "Carol Davis",
    class: "10th",
    section: "A",
    email: "carol.davis@school.edu",
    phone: "+1234567892",
    photo: "/diverse-student-portraits.png",
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-01-15T10:00:00Z",
  },
]

export default function AttendanceSessionPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const [user, setUser] = useState<User | null>(null)
  const [session, setSession] = useState<AttendanceSession | null>(null)
  const [students, setStudents] = useState<Student[]>([])
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([])
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [uploadPreview, setUploadPreview] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [aiResults, setAiResults] = useState<AIDetectionResult[]>([])
  const [step, setStep] = useState<"upload" | "review" | "completed">("upload")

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

    // Mock session data
    const mockSession: AttendanceSession = {
      id: params.sessionId as string,
      class: "10th",
      section: "A",
      subject: "Mathematics",
      date: new Date().toISOString().split("T")[0],
      startTime: new Date().toTimeString().slice(0, 5),
      status: "in-progress",
      uploadType: "photo",
      totalStudents: 3,
      presentCount: 0,
      absentCount: 0,
      lowConfidenceCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    setSession(mockSession)
    setStudents(mockStudents)

    // Initialize attendance records
    const initialRecords: AttendanceRecord[] = mockStudents.map((student) => ({
      id: `${mockSession.id}-${student.id}`,
      sessionId: mockSession.id,
      studentId: student.id,
      studentName: student.name,
      status: "absent",
    }))
    setAttendanceRecords(initialRecords)
  }, [params.sessionId, router])

  const handleFileUpload = async (file: File) => {
    setUploadedFile(file)
    setIsProcessing(true)

    // Create preview
    const reader = new FileReader()
    reader.onload = (e) => {
      setUploadPreview(e.target?.result as string)
    }
    reader.readAsDataURL(file)

    // Simulate AI processing
    setTimeout(() => {
      // Mock AI detection results
      const mockResults: AIDetectionResult[] = [
        {
          studentId: "1",
          studentName: "Alice Johnson",
          confidence: 0.95,
          detected: true,
          boundingBox: { x: 100, y: 150, width: 80, height: 100 },
        },
        {
          studentId: "2",
          studentName: "Bob Smith",
          confidence: 0.68,
          detected: true,
          boundingBox: { x: 250, y: 180, width: 75, height: 95 },
        },
        {
          studentId: "3",
          studentName: "Carol Davis",
          confidence: 0.0,
          detected: false,
        },
      ]

      setAiResults(mockResults)

      // Update attendance records based on AI results
      const updatedRecords = attendanceRecords.map((record) => {
        const aiResult = mockResults.find((r) => r.studentId === record.studentId)
        if (aiResult) {
          if (aiResult.confidence >= 0.8) {
            return { ...record, status: "present" as const, confidence: aiResult.confidence }
          } else if (aiResult.confidence >= 0.5) {
            return { ...record, status: "low-confidence" as const, confidence: aiResult.confidence }
          }
        }
        return { ...record, status: "absent" as const }
      })

      setAttendanceRecords(updatedRecords)
      setIsProcessing(false)
      setStep("review")

      toast({
        title: "AI Processing Complete",
        description: "Review the attendance results and make any necessary adjustments.",
      })
    }, 3000)
  }

  const handleAttendanceUpdate = (studentId: string, status: "present" | "absent" | "low-confidence") => {
    setAttendanceRecords((prev) =>
      prev.map((record) =>
        record.studentId === studentId
          ? { ...record, status, manualOverride: true, confirmedAt: new Date().toISOString() }
          : record,
      ),
    )
  }

  const handleSubmitAttendance = async () => {
    setIsProcessing(true)

    // Simulate API call
    setTimeout(() => {
      const presentCount = attendanceRecords.filter((r) => r.status === "present").length
      const absentCount = attendanceRecords.filter((r) => r.status === "absent").length
      const lowConfidenceCount = attendanceRecords.filter((r) => r.status === "low-confidence").length

      if (session) {
        const updatedSession: AttendanceSession = {
          ...session,
          status: "completed",
          endTime: new Date().toTimeString().slice(0, 5),
          presentCount,
          absentCount,
          lowConfidenceCount,
          updatedAt: new Date().toISOString(),
        }
        setSession(updatedSession)
      }

      setStep("completed")
      setIsProcessing(false)

      toast({
        title: "Attendance Submitted",
        description: `Attendance recorded for ${presentCount} present, ${absentCount} absent students.`,
      })
    }, 1500)
  }

  if (!user || !session) return null

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Button variant="ghost" size="sm" onClick={() => router.push("/dashboard/attendance")}>
          <ArrowLeft className="h-4 w-4" />
          Back to Sessions
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            {session.class} - {session.section} | {session.subject}
          </h1>
          <p className="text-muted-foreground">
            {session.date} at {session.startTime}
            {session.endTime && ` - ${session.endTime}`}
          </p>
        </div>
        <Badge variant={session.status === "completed" ? "default" : "secondary"} className="ml-auto">
          {session.status}
        </Badge>
      </div>

      {step === "upload" && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Upload className="h-5 w-5" />
              <span>Upload Classroom Media</span>
            </CardTitle>
            <CardDescription>
              Upload a photo or short video (5-10 seconds) of the classroom for AI-powered attendance tracking.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FileUploadArea
              onFileUpload={handleFileUpload}
              acceptedTypes={["image/*", "video/*"]}
              maxSize={50 * 1024 * 1024} // 50MB
              isProcessing={isProcessing}
            />
          </CardContent>
        </Card>
      )}

      {step === "review" && (
        <>
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  {session.uploadType === "photo" ? <Camera className="h-5 w-5" /> : <Video className="h-5 w-5" />}
                  <span>Uploaded {session.uploadType === "photo" ? "Photo" : "Video"}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {uploadPreview && (
                  <div className="relative rounded-lg overflow-hidden bg-muted">
                    {session.uploadType === "photo" ? (
                      <img
                        src={uploadPreview || "/placeholder.svg"}
                        alt="Classroom"
                        className="w-full h-64 object-cover"
                      />
                    ) : (
                      <video src={uploadPreview} className="w-full h-64 object-cover" controls />
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Detection Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Total Students</span>
                    <Badge variant="outline">{session.totalStudents}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-green-600">Recognized & Present</span>
                    <Badge className="bg-green-100 text-green-800">
                      {attendanceRecords.filter((r) => r.status === "present").length}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-yellow-600">Low Confidence</span>
                    <Badge className="bg-yellow-100 text-yellow-800">
                      {attendanceRecords.filter((r) => r.status === "low-confidence").length}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-red-600">Not Detected</span>
                    <Badge className="bg-red-100 text-red-800">
                      {attendanceRecords.filter((r) => r.status === "absent").length}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Review & Confirm Attendance</CardTitle>
              <CardDescription>
                Review the AI detection results and make manual adjustments if needed before submitting.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <AttendanceResults
                students={students}
                attendanceRecords={attendanceRecords}
                onUpdate={handleAttendanceUpdate}
              />
              <div className="flex justify-end mt-6">
                <Button onClick={handleSubmitAttendance} disabled={isProcessing}>
                  {isProcessing ? "Submitting..." : "Submit Attendance"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </>
      )}

      {step === "completed" && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span>Attendance Completed</span>
            </CardTitle>
            <CardDescription>Attendance has been successfully recorded for this session.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{session.presentCount}</div>
                <div className="text-sm text-green-700">Present</div>
              </div>
              <div className="text-center p-4 bg-yellow-50 rounded-lg">
                <div className="text-2xl font-bold text-yellow-600">{session.lowConfidenceCount}</div>
                <div className="text-sm text-yellow-700">Low Confidence</div>
              </div>
              <div className="text-center p-4 bg-red-50 rounded-lg">
                <div className="text-2xl font-bold text-red-600">{session.absentCount}</div>
                <div className="text-sm text-red-700">Absent</div>
              </div>
            </div>
            <div className="flex justify-center mt-6">
              <Button onClick={() => router.push("/dashboard/attendance")}>Back to Sessions</Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
