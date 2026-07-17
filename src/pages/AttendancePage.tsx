import { useState } from "react"
import { DashboardLayout } from "@/components/layout/DashboardLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { CalendarCheck, TrendingUp, Users, AlertCircle, Download, BellRing } from "lucide-react"
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, LineChart, Line, Cell
} from "recharts"
import { toast } from "sonner"
import jsPDF from "jspdf"
import autoTable from 'jspdf-autotable'

// Mock data generator for monthly variations
const getMonthlyData = (month: string) => {
  const base = month === "Oct" ? 90 : month === "Sep" ? 94 : 96
  return [
    { class: "Class 6", present: base - 2, absent: 100 - (base - 2), percentage: base - 2 },
    { class: "Class 7", present: base + 1, absent: 100 - (base + 1), percentage: base + 1 },
    { class: "Class 8", present: base - 4, absent: 100 - (base - 4), percentage: base - 4 },
    { class: "Class 9", present: base + 3, absent: 100 - (base + 3), percentage: base + 3 },
    { class: "Class 10", present: base, absent: 100 - base, percentage: base },
    { class: "Class 11", present: base - 3, absent: 100 - (base - 3), percentage: base - 3 },
    { class: "Class 12", present: base + 2, absent: 100 - (base + 2), percentage: base + 2 },
  ]
}

const trendData = [
  { month: "Aug", present: 96, absent: 4 },
  { month: "Sep", present: 93, absent: 7 },
  { month: "Oct", present: 91, absent: 9 },
  { month: "Nov", present: 95, absent: 5 },
  { month: "Dec", present: 88, absent: 12 },
  { month: "Jan", present: 94, absent: 6 },
]

const absentStudents = [
  { name: "Priya Mehta", class: "9-A", days: 3, reason: "Sick" },
  { name: "Arjun Singh", class: "10-B", days: 5, reason: "Family Event" },
  { name: "Kavya Reddy", class: "7-A", days: 2, reason: "Medical" },
  { name: "Rohan Gupta", class: "12-C", days: 1, reason: "Unexcused" },
  { name: "Sneha Joshi", class: "8-B", days: 4, reason: "Medical" },
]

export default function AttendancePage() {
  const [selectedMonth, setSelectedMonth] = useState("Oct")
  const classData = getMonthlyData(selectedMonth)
  
  // Overall avg calculation
  const avgAttendance = Math.round(classData.reduce((acc, curr) => acc + curr.percentage, 0) / classData.length)

  const handleExportPDF = () => {
    const doc = new jsPDF()
    
    doc.setFont("helvetica", "bold")
    doc.setFontSize(16)
    doc.text("SMART SCHOOL", 105, 20, { align: "center" })
    doc.setFontSize(12)
    doc.text(`Attendance Report - ${selectedMonth} 2023`, 105, 28, { align: "center" })
    
    doc.setFontSize(10)
    doc.setFont("helvetica", "normal")
    doc.text(`Overall Average: ${avgAttendance}%`, 14, 40)
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 46)
    
    autoTable(doc, {
      startY: 55,
      head: [['Class', 'Present (%)', 'Absent (%)', 'Status']],
      body: classData.map(c => [
        c.class, 
        `${c.percentage}%`, 
        `${c.absent}%`, 
        c.percentage >= 90 ? 'Excellent' : 'Needs Improvement'
      ]),
      theme: 'grid',
      headStyles: { fillColor: [33, 102, 237] }
    })
    
    doc.save(`Attendance_Report_${selectedMonth}.pdf`)
    toast.success("Attendance report exported as PDF")
  }

  const handleSendReminders = () => {
    toast.success(`SMS reminders sent to parents of ${absentStudents.length} absent students.`)
  }

  // Generate simple heatmap data (7 cols x 5 rows)
  const heatmapData = Array.from({ length: 35 }, (_, i) => {
    const val = Math.floor(Math.random() * 30) + 70; // 70-100 range
    let colorClass = "bg-emerald-500" // 95-100
    if (val < 80) colorClass = "bg-rose-400"
    else if (val < 90) colorClass = "bg-amber-400"
    else if (val < 95) colorClass = "bg-emerald-300"
    
    return { day: i + 1, val, colorClass }
  })

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">Attendance Dashboard</h1>
            <p className="text-gray-500 mt-1">Track school-wide attendance trends and anomalies.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Select value={selectedMonth} onValueChange={setSelectedMonth}>
              <SelectTrigger className="w-[180px] bg-white shadow-sm">
                <SelectValue placeholder="Select Month" />
              </SelectTrigger>
              <SelectContent>
                {["Aug", "Sep", "Oct", "Nov", "Dec", "Jan"].map(m => (
                  <SelectItem key={m} value={m}>{m} 2023</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button onClick={handleExportPDF} className="shadow-sm">
              <Download className="mr-2 h-4 w-4" /> Export Report
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:gap-6 grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Today's Avg", value: `${avgAttendance}%`, icon: CalendarCheck, color: "text-blue-600", bg: "bg-blue-50" },
            { label: "Present Today", value: "782", icon: Users, color: "text-emerald-600", bg: "bg-emerald-50" },
            { label: "Absent Today", value: "68", icon: AlertCircle, color: "text-rose-600", bg: "bg-rose-50" },
            { label: "Monthly Trend", value: "Stable", icon: TrendingUp, color: "text-purple-600", bg: "bg-purple-50" },
          ].map((stat) => (
            <Card key={stat.label} className="border-gray-200 shadow-sm">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-center gap-4">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${stat.bg}`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{stat.label}</p>
                    <p className="text-2xl font-extrabold text-gray-900 mt-0.5">{stat.value}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Charts */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="shadow-sm border-gray-200">
              <CardHeader className="border-b border-gray-100 pb-4">
                <CardTitle className="text-lg">Class-wise Attendance ({selectedMonth})</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="h-[280px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={classData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                      <XAxis dataKey="class" axisLine={false} tickLine={false} tick={{ fill: "#6B7280", fontSize: 12, fontWeight: 500 }} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: "#6B7280", fontSize: 12 }} domain={[70, 100]} tickFormatter={(v) => `${v}%`} />
                      <RechartsTooltip 
                        contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)", fontWeight: "bold" }} 
                        formatter={(v) => [`${v}%`, "Attendance"]} 
                        cursor={{fill: '#F3F4F6'}}
                      />
                      <Bar dataKey="percentage" radius={[6, 6, 0, 0]} maxBarSize={50}>
                        {classData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.percentage < 90 ? 'hsl(38 92% 50%)' : 'hsl(var(--primary))'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-gray-200">
              <CardHeader className="border-b border-gray-100 pb-4">
                <CardTitle className="text-lg">6-Month Trend Overview</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#6B7280", fontSize: 12, fontWeight: 500 }} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: "#6B7280", fontSize: 12 }} domain={[80, 100]} tickFormatter={(v) => `${v}%`} />
                      <RechartsTooltip 
                        contentStyle={{ borderRadius: "8px", border: "1px solid #E5E7EB", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }} 
                        formatter={(v) => [`${v}%`, "Overall Attendance"]} 
                      />
                      <Line type="monotone" dataKey="present" stroke="hsl(var(--primary))" strokeWidth={4} dot={{ r: 5, strokeWidth: 2, fill: "white" }} activeDot={{ r: 7 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Heatmap */}
            <Card className="shadow-sm border-gray-200">
              <CardHeader className="border-b border-gray-100 pb-4">
                <CardTitle className="text-lg text-center">School Activity Heatmap</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid grid-cols-7 gap-1.5 mb-2">
                  {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
                    <div key={Math.random()} className="text-center text-[10px] font-bold text-gray-400">{d}</div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-1.5">
                  {heatmapData.map((d, i) => (
                    <div 
                      key={i} 
                      className={`aspect-square rounded-sm ${d.day % 7 === 1 ? 'bg-gray-100' : d.colorClass} flex items-center justify-center cursor-pointer transition-transform hover:scale-110 hover:ring-2 hover:ring-offset-1 hover:ring-primary/30`}
                      title={d.day % 7 === 1 ? 'Sunday' : `Attendance: ${d.val}%`}
                    ></div>
                  ))}
                </div>
                <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100 text-[10px] font-semibold text-gray-500 uppercase">
                  <span>Low (below 80%)</span>
                  <div className="flex gap-1">
                    <div className="w-3 h-3 rounded-sm bg-rose-400"></div>
                    <div className="w-3 h-3 rounded-sm bg-amber-400"></div>
                    <div className="w-3 h-3 rounded-sm bg-emerald-300"></div>
                    <div className="w-3 h-3 rounded-sm bg-emerald-500"></div>
                  </div>
                  <span>High (above 95%)</span>
                </div>
              </CardContent>
            </Card>

            {/* Absent List */}
            <Card className="shadow-sm border-gray-200">
              <CardHeader className="flex flex-row items-center justify-between border-b border-gray-100 pb-4">
                <CardTitle className="text-lg">Critical Absences</CardTitle>
                <Badge variant="destructive" className="font-bold">{absentStudents.length}</Badge>
              </CardHeader>
              <CardContent className="pt-4 p-0">
                <div className="divide-y divide-gray-50">
                  {absentStudents.map((s) => (
                    <div key={s.name} className="flex items-center justify-between px-5 py-3 hover:bg-gray-50 transition-colors">
                      <div>
                        <p className="text-sm font-bold text-gray-900">{s.name}</p>
                        <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider mt-0.5">Class {s.class} · {s.reason}</p>
                      </div>
                      <Badge variant="outline" className={`font-bold border-0 ${s.days >= 4 ? "bg-rose-100 text-rose-700" : "bg-amber-100 text-amber-700"}`}>
                        {s.days} days
                      </Badge>
                    </div>
                  ))}
                </div>
                <div className="p-4 border-t border-gray-100 bg-gray-50/50 rounded-b-xl">
                  <Button onClick={handleSendReminders} variant="outline" className="w-full bg-white border-primary/20 text-primary hover:bg-primary/5 font-bold shadow-sm">
                    <BellRing className="mr-2 h-4 w-4" /> Remind Parents
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}