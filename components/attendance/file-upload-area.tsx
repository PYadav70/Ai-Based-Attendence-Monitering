"use client"

import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Upload, Camera, Video, FileImage, FileVideo, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface FileUploadAreaProps {
  onFileUpload: (file: File) => void
  acceptedTypes: string[]
  maxSize: number
  isProcessing?: boolean
}

export function FileUploadArea({ onFileUpload, acceptedTypes, maxSize, isProcessing = false }: FileUploadAreaProps) {
  const [uploadProgress, setUploadProgress] = useState(0)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0]
    if (file) {
      setSelectedFile(file)

      // Create preview
      const reader = new FileReader()
      reader.onload = (e) => {
        setPreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".png", ".jpg", ".jpeg", ".gif"],
      "video/*": [".mp4", ".mov", ".avi", ".mkv"],
    },
    maxSize,
    multiple: false,
  })

  const handleUpload = () => {
    if (selectedFile) {
      // Simulate upload progress
      setUploadProgress(0)
      const interval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval)
            onFileUpload(selectedFile)
            return 100
          }
          return prev + 10
        })
      }, 200)
    }
  }

  const handleRemove = () => {
    setSelectedFile(null)
    setPreview(null)
    setUploadProgress(0)
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const isImage = selectedFile?.type.startsWith("image/")
  const isVideo = selectedFile?.type.startsWith("video/")

  if (isProcessing) {
    return (
      <div className="border-2 border-dashed border-border rounded-lg p-8">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <div>
            <h3 className="text-lg font-medium">Processing with AI...</h3>
            <p className="text-muted-foreground">Analyzing the uploaded media for student recognition</p>
          </div>
          <Progress value={75} className="w-full max-w-xs mx-auto" />
        </div>
      </div>
    )
  }

  if (selectedFile && preview) {
    return (
      <div className="space-y-4">
        <div className="border-2 border-border rounded-lg p-4">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              {isImage ? (
                <img src={preview || "/placeholder.svg"} alt="Preview" className="w-32 h-24 object-cover rounded-lg" />
              ) : isVideo ? (
                <video src={preview} className="w-32 h-24 object-cover rounded-lg" controls />
              ) : (
                <div className="w-32 h-24 bg-muted rounded-lg flex items-center justify-center">
                  {isVideo ? <FileVideo className="h-8 w-8" /> : <FileImage className="h-8 w-8" />}
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium truncate">{selectedFile.name}</h4>
                  <p className="text-sm text-muted-foreground">{formatFileSize(selectedFile.size)}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    {isImage ? <Camera className="h-4 w-4" /> : <Video className="h-4 w-4" />}
                    <span className="text-xs text-muted-foreground capitalize">
                      {isImage ? "Photo" : "Video"} ready for processing
                    </span>
                  </div>
                </div>
                <Button variant="ghost" size="sm" onClick={handleRemove}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {uploadProgress > 0 && uploadProgress < 100 && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Uploading...</span>
              <span>{uploadProgress}%</span>
            </div>
            <Progress value={uploadProgress} />
          </div>
        )}

        <div className="flex justify-center">
          <Button onClick={handleUpload} disabled={uploadProgress > 0 && uploadProgress < 100}>
            <Upload className="h-4 w-4 mr-2" />
            Process with AI
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div
      {...getRootProps()}
      className={cn(
        "border-2 border-dashed border-border rounded-lg p-8 text-center cursor-pointer transition-colors",
        isDragActive && "border-primary bg-primary/5",
      )}
    >
      <input {...getInputProps()} />
      <div className="space-y-4">
        <div className="flex justify-center space-x-4">
          <div className="bg-primary/10 rounded-full p-3">
            <Camera className="h-6 w-6 text-primary" />
          </div>
          <div className="bg-primary/10 rounded-full p-3">
            <Video className="h-6 w-6 text-primary" />
          </div>
        </div>
        <div>
          <h3 className="text-lg font-medium">
            {isDragActive ? "Drop your file here" : "Upload classroom photo or video"}
          </h3>
          <p className="text-muted-foreground mt-1">Drag and drop a file here, or click to select</p>
          <p className="text-sm text-muted-foreground mt-2">
            Supports: Images (PNG, JPG, GIF) and Videos (MP4, MOV, AVI) up to {formatFileSize(maxSize)}
          </p>
        </div>
        <Button variant="outline">
          <Upload className="h-4 w-4 mr-2" />
          Choose File
        </Button>
      </div>
    </div>
  )
}
