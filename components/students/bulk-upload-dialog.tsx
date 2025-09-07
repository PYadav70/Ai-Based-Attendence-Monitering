"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Upload, Download, FileText, AlertCircle } from "lucide-react"
import type { Student } from "@/types/student"
import { useToast } from "@/hooks/use-toast"

interface BulkUploadDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onUpload: (students: Omit<Student, "id" | "createdAt" | "updatedAt">[]) => void
}

export function BulkUploadDialog({ open, onOpenChange, onUpload }: BulkUploadDialogProps) {
  const [file, setFile] = useState<File | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<string[]>([])
  const { toast } = useToast()

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      if (selectedFile.type !== "text/csv" && !selectedFile.name.endsWith(".csv")) {
        toast({
          title: "Invalid File Type",
          description: "Please select a CSV file.",
          variant: "destructive",
        })
        return
      }
      setFile(selectedFile)
      setErrors([])
    }
  }

  const parseCSV = (csvText: string): Omit<Student, "id" | "createdAt" | "updatedAt">[] => {
    const lines = csvText.split("\n").filter((line) => line.trim())
    const headers = lines[0].split(",").map((h) => h.trim().toLowerCase())

    const requiredHeaders = ["studentid", "name", "class", "section", "email"]
    const missingHeaders = requiredHeaders.filter((h) => !headers.includes(h))

    if (missingHeaders.length > 0) {
      throw new Error(`Missing required columns: ${missingHeaders.join(", ")}`)
    }

    const students: Omit<Student, "id" | "createdAt" | "updatedAt">[] = []
    const validationErrors: string[] = []

    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(",").map((v) => v.trim())
      const student: any = {}

      headers.forEach((header, index) => {
        switch (header) {
          case "studentid":
            student.studentId = values[index] || ""
            break
          case "rollno":
            student.rollNo = values[index] || ""
            break
          case "name":
            student.name = values[index] || ""
            break
          case "class":
            student.class = values[index] || ""
            break
          case "section":
            student.section = values[index] || ""
            break
          case "email":
            student.email = values[index] || ""
            break
          case "phone":
            student.phone = values[index] || ""
            break
        }
      })

      // Validate required fields
      if (!student.studentId) validationErrors.push(`Row ${i + 1}: Student ID is required`)
      if (!student.name) validationErrors.push(`Row ${i + 1}: Name is required`)
      if (!student.class) validationErrors.push(`Row ${i + 1}: Class is required`)
      if (!student.section) validationErrors.push(`Row ${i + 1}: Section is required`)
      if (!student.email) validationErrors.push(`Row ${i + 1}: Email is required`)

      // Validate email format
      if (student.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(student.email)) {
        validationErrors.push(`Row ${i + 1}: Invalid email format`)
      }

      if (validationErrors.length === 0 || validationErrors.length < 5) {
        // Allow some errors but not too many
        students.push(student)
      }
    }

    if (validationErrors.length > 0) {
      setErrors(validationErrors.slice(0, 10)) // Show first 10 errors
    }

    return students
  }

  const handleUpload = async () => {
    if (!file) return

    setIsLoading(true)
    setErrors([])

    try {
      const csvText = await file.text()
      const students = parseCSV(csvText)

      if (students.length === 0) {
        throw new Error("No valid student records found in the CSV file.")
      }

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      onUpload(students)

      toast({
        title: "Bulk Upload Successful",
        description: `${students.length} students have been added successfully.`,
      })

      setFile(null)
      onOpenChange(false)
    } catch (error) {
      toast({
        title: "Upload Failed",
        description: error instanceof Error ? error.message : "Failed to process CSV file.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const downloadTemplate = () => {
    const csvContent =
      "studentId,rollNo,name,class,section,email,phone\nSTU001,001,John Doe,10th,A,john.doe@school.edu,+1234567890\nSTU002,002,Jane Smith,10th,A,jane.smith@school.edu,+1234567891"
    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "students_template.csv"
    a.click()
    window.URL.revokeObjectURL(url)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Bulk Upload Students</DialogTitle>
          <DialogDescription>
            Upload a CSV file to add multiple students at once. Make sure your file follows the required format.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <Alert>
            <FileText className="h-4 w-4" />
            <AlertDescription>
              Your CSV file should include columns: studentId, name, class, section, email. Optional columns: rollNo,
              phone.
            </AlertDescription>
          </Alert>

          <div className="flex items-center justify-between">
            <Label>Download Template</Label>
            <Button variant="outline" size="sm" onClick={downloadTemplate}>
              <Download className="h-4 w-4 mr-2" />
              CSV Template
            </Button>
          </div>

          <div className="space-y-2">
            <Label htmlFor="csvFile">Select CSV File</Label>
            <Input id="csvFile" type="file" accept=".csv" onChange={handleFileChange} />
          </div>

          {file && (
            <div className="bg-muted p-3 rounded-lg">
              <div className="flex items-center space-x-2">
                <FileText className="h-4 w-4" />
                <span className="text-sm font-medium">{file.name}</span>
                <span className="text-xs text-muted-foreground">({(file.size / 1024).toFixed(1)} KB)</span>
              </div>
            </div>
          )}

          {errors.length > 0 && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                <div className="font-medium mb-2">Validation Errors:</div>
                <ul className="text-sm space-y-1">
                  {errors.map((error, index) => (
                    <li key={index}>• {error}</li>
                  ))}
                  {errors.length === 10 && <li>• ... and more</li>}
                </ul>
              </AlertDescription>
            </Alert>
          )}
        </div>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="button" onClick={handleUpload} disabled={!file || isLoading}>
            <Upload className="h-4 w-4 mr-2" />
            {isLoading ? "Uploading..." : "Upload Students"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
