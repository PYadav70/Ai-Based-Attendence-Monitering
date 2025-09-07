export interface AttendanceSession {
  id: string
  class: string
  section: string
  subject: string
  date: string
  startTime: string
  endTime?: string
  status: "in-progress" | "completed" | "cancelled"
  uploadType: "photo" | "video"
  uploadUrl?: string
  totalStudents: number
  presentCount: number
  absentCount: number
  lowConfidenceCount: number
  createdAt: string
  updatedAt: string
}

export interface AttendanceRecord {
  id: string
  sessionId: string
  studentId: string
  studentName: string
  status: "present" | "absent" | "low-confidence"
  confidence?: number
  manualOverride?: boolean
  detectedAt?: string
  confirmedAt?: string
  notes?: string
}

export interface AIDetectionResult {
  studentId: string
  studentName: string
  confidence: number
  boundingBox?: {
    x: number
    y: number
    width: number
    height: number
  }
  detected: boolean
}
