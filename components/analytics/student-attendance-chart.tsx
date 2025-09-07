"use client"

import { Line, LineChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

// Mock data for student attendance trend
const attendanceData = [
  { month: "Aug", attendance: 85 },
  { month: "Sep", attendance: 78 },
  { month: "Oct", attendance: 82 },
  { month: "Nov", attendance: 75 },
  { month: "Dec", attendance: 79 },
  { month: "Jan", attendance: 77 },
]

export function StudentAttendanceChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Attendance Trend</CardTitle>
        <CardDescription>Your monthly attendance percentage over time</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            attendance: {
              label: "Attendance %",
              color: "hsl(var(--chart-1))",
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={attendanceData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis domain={[0, 100]} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line
                type="monotone"
                dataKey="attendance"
                stroke="var(--color-attendance)"
                strokeWidth={2}
                dot={{ fill: "var(--color-attendance)", strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
