"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { AlertTriangle } from "lucide-react"
import type { Student } from "@/types/student"
import { useToast } from "@/hooks/use-toast"

interface DeleteStudentDialogProps {
  student: Student | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onDelete: (studentId: string) => void
}

export function DeleteStudentDialog({ student, open, onOpenChange, onDelete }: DeleteStudentDialogProps) {
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const handleDelete = async () => {
    if (!student) return

    setIsLoading(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      onDelete(student.id)

      toast({
        title: "Student Deleted",
        description: `${student.name} has been removed from the system.`,
      })

      onOpenChange(false)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete student. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  if (!student) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[400px]">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <AlertTriangle className="h-5 w-5 text-destructive" />
            <span>Delete Student</span>
          </DialogTitle>
          <DialogDescription>
            Are you sure you want to delete <strong>{student.name}</strong>? This action cannot be undone and will
            remove all associated attendance records.
          </DialogDescription>
        </DialogHeader>

        <div className="bg-muted p-4 rounded-lg">
          <div className="space-y-1 text-sm">
            <div>
              <strong>Student ID:</strong> {student.studentId}
            </div>
            <div>
              <strong>Class:</strong> {student.class} - {student.section}
            </div>
            <div>
              <strong>Email:</strong> {student.email}
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="button" variant="destructive" onClick={handleDelete} disabled={isLoading}>
            {isLoading ? "Deleting..." : "Delete Student"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
