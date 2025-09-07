"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { StudentsTable } from "@/components/students/students-table"
import { AddStudentDialog } from "@/components/students/add-student-dialog"
import { BulkUploadDialog } from "@/components/students/bulk-upload-dialog"
import { Plus, Upload, Search, Filter } from "lucide-react"
import type { Student } from "@/types/student"
import type { User } from "@/types/user"

// Mock data for demonstration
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
    class: "9th",
    section: "B",
    email: "carol.davis@school.edu",
    phone: "+1234567892",
    photo: "/diverse-student-portraits.png",
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-01-15T10:00:00Z",
  },
  {
    id: "4",
    studentId: "STU004",
    rollNo: "004",
    name: "David Wilson",
    class: "11th",
    section: "C",
    email: "david.wilson@school.edu",
    phone: "+1234567893",
    photo: "/diverse-student-portraits.png",
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-01-15T10:00:00Z",
  },
  {
    id: "5",
    studentId: "STU005",
    rollNo: "005",
    name: "Emma Brown",
    class: "10th",
    section: "B",
    email: "emma.brown@school.edu",
    phone: "+1234567894",
    photo: "/diverse-student-portraits.png",
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-01-15T10:00:00Z",
  },
]

export default function StudentsPage() {
  const [user, setUser] = useState<User | null>(null)
  const [students, setStudents] = useState<Student[]>(mockStudents)
  const [filteredStudents, setFilteredStudents] = useState<Student[]>(mockStudents)
  const [searchTerm, setSearchTerm] = useState("")
  const [classFilter, setClassFilter] = useState("all")
  const [sectionFilter, setSectionFilter] = useState("all")
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [showBulkUpload, setShowBulkUpload] = useState(false)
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

  useEffect(() => {
    let filtered = students

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (student) =>
          student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          student.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
          student.rollNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
          student.email.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    // Apply class filter
    if (classFilter !== "all") {
      filtered = filtered.filter((student) => student.class === classFilter)
    }

    // Apply section filter
    if (sectionFilter !== "all") {
      filtered = filtered.filter((student) => student.section === sectionFilter)
    }

    setFilteredStudents(filtered)
  }, [students, searchTerm, classFilter, sectionFilter])

  const handleAddStudent = (newStudent: Omit<Student, "id" | "createdAt" | "updatedAt">) => {
    const student: Student = {
      ...newStudent,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    setStudents((prev) => [...prev, student])
  }

  const handleUpdateStudent = (updatedStudent: Student) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === updatedStudent.id ? { ...updatedStudent, updatedAt: new Date().toISOString() } : student,
      ),
    )
  }

  const handleDeleteStudent = (studentId: string) => {
    setStudents((prev) => prev.filter((student) => student.id !== studentId))
  }

  const handleBulkUpload = (uploadedStudents: Omit<Student, "id" | "createdAt" | "updatedAt">[]) => {
    const newStudents: Student[] = uploadedStudents.map((student) => ({
      ...student,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }))
    setStudents((prev) => [...prev, ...newStudents])
  }

  if (!user) return null

  // Get unique classes and sections for filters
  const uniqueClasses = Array.from(new Set(students.map((s) => s.class))).sort()
  const uniqueSections = Array.from(new Set(students.map((s) => s.section))).sort()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Student Management</h1>
          <p className="text-muted-foreground">Manage your students and their information</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button onClick={() => setShowBulkUpload(true)} variant="outline">
            <Upload className="h-4 w-4" />
            Bulk Upload
          </Button>
          <Button onClick={() => setShowAddDialog(true)}>
            <Plus className="h-4 w-4" />
            Add Student
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Students ({filteredStudents.length})</CardTitle>
          <CardDescription>Search and filter students by name, ID, class, or section</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search students..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Select value={classFilter} onValueChange={setClassFilter}>
                <SelectTrigger className="w-32">
                  <Filter className="h-4 w-4" />
                  <SelectValue placeholder="Class" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Classes</SelectItem>
                  {uniqueClasses.map((cls) => (
                    <SelectItem key={cls} value={cls}>
                      {cls}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={sectionFilter} onValueChange={setSectionFilter}>
                <SelectTrigger className="w-32">
                  <Filter className="h-4 w-4" />
                  <SelectValue placeholder="Section" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sections</SelectItem>
                  {uniqueSections.map((section) => (
                    <SelectItem key={section} value={section}>
                      {section}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <StudentsTable students={filteredStudents} onUpdate={handleUpdateStudent} onDelete={handleDeleteStudent} />
        </CardContent>
      </Card>

      <AddStudentDialog open={showAddDialog} onOpenChange={setShowAddDialog} onAdd={handleAddStudent} />

      <BulkUploadDialog open={showBulkUpload} onOpenChange={setShowBulkUpload} onUpload={handleBulkUpload} />
    </div>
  )
}
