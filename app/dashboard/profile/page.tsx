import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Mail, Phone, MapPin, Calendar, Edit } from "lucide-react"

// Mock student profile data
const mockProfile = {
  name: "John Doe",
  email: "john.doe@college.edu",
  phone: "+1 (555) 123-4567",
  rollNo: "CS2021001",
  studentId: "STU001",
  class: "CSE-A",
  section: "A",
  department: "Computer Science",
  year: "3rd Year",
  address: "123 College Street, University Town, ST 12345",
  dateOfBirth: "1999-05-15",
  admissionDate: "2021-08-15",
  guardianName: "Jane Doe",
  guardianPhone: "+1 (555) 987-6543",
  overallAttendance: 78.5,
  status: "Active",
}

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">My Profile</h1>
        <p className="text-muted-foreground">View and manage your personal information</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile Overview */}
        <Card className="lg:col-span-1">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Avatar className="h-24 w-24">
                <AvatarImage src="/diverse-student-profiles.png" />
                <AvatarFallback className="text-lg">
                  {mockProfile.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
            </div>
            <CardTitle className="text-xl">{mockProfile.name}</CardTitle>
            <CardDescription>{mockProfile.rollNo}</CardDescription>
            <div className="flex justify-center space-x-2 mt-2">
              <Badge variant="default">{mockProfile.status}</Badge>
              <Badge variant={mockProfile.overallAttendance >= 75 ? "default" : "destructive"}>
                {mockProfile.overallAttendance >= 75 ? "Good Standing" : "Defaulter"}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-2">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{mockProfile.email}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{mockProfile.phone}</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">
                {mockProfile.class} - {mockProfile.department}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">Admitted: {new Date(mockProfile.admissionDate).toLocaleDateString()}</span>
            </div>
          </CardContent>
        </Card>

        {/* Personal Information */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Your personal details and contact information</CardDescription>
            </div>
            <Button variant="outline" size="sm">
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </Button>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" value={mockProfile.name} readOnly />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" value={mockProfile.email} readOnly />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" value={mockProfile.phone} readOnly />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dob">Date of Birth</Label>
                <Input id="dob" value={new Date(mockProfile.dateOfBirth).toLocaleDateString()} readOnly />
              </div>
              <div className="space-y-2">
                <Label htmlFor="rollNo">Roll Number</Label>
                <Input id="rollNo" value={mockProfile.rollNo} readOnly />
              </div>
              <div className="space-y-2">
                <Label htmlFor="studentId">Student ID</Label>
                <Input id="studentId" value={mockProfile.studentId} readOnly />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Input id="address" value={mockProfile.address} readOnly />
            </div>
          </CardContent>
        </Card>

        {/* Academic Information */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Academic Information</CardTitle>
            <CardDescription>Your academic details and current status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="department">Department</Label>
                <Input id="department" value={mockProfile.department} readOnly />
              </div>
              <div className="space-y-2">
                <Label htmlFor="class">Class</Label>
                <Input id="class" value={mockProfile.class} readOnly />
              </div>
              <div className="space-y-2">
                <Label htmlFor="section">Section</Label>
                <Input id="section" value={mockProfile.section} readOnly />
              </div>
              <div className="space-y-2">
                <Label htmlFor="year">Academic Year</Label>
                <Input id="year" value={mockProfile.year} readOnly />
              </div>
              <div className="space-y-2">
                <Label htmlFor="attendance">Overall Attendance</Label>
                <Input id="attendance" value={`${mockProfile.overallAttendance}%`} readOnly />
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Input id="status" value={mockProfile.status} readOnly />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Guardian Information */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Guardian Information</CardTitle>
            <CardDescription>Emergency contact details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="guardianName">Guardian Name</Label>
              <Input id="guardianName" value={mockProfile.guardianName} readOnly />
            </div>
            <div className="space-y-2">
              <Label htmlFor="guardianPhone">Guardian Phone</Label>
              <Input id="guardianPhone" value={mockProfile.guardianPhone} readOnly />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
