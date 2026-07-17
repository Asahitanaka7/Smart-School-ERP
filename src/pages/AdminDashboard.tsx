import { useState } from "react"
import { DashboardLayout } from "@/components/layout/DashboardLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Users, UserCheck, CreditCard, AlertCircle, ArrowUpRight, ArrowDownRight, 
  GraduationCap, TrendingUp, MessageSquare, Plus, FileText, CheckCircle2,
  Calendar, Clock, Bus, Megaphone
} from "lucide-react"
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, Area, AreaChart
} from "recharts"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { toast } from "sonner"
import jsPDF from "jspdf"
import autoTable from 'jspdf-autotable'

const attendanceData = [
  { name: 'Mon', students: 92, teachers: 97 },
  { name: 'Tue', students: 95, teachers: 100 },
  { name: 'Wed', students: 89, teachers: 95 },
  { name: 'Thu', students: 96, teachers: 100 },
  { name: 'Fri', students: 94, teachers: 97 },
  { name: 'Sat', students: 85, teachers: 90 },
]

const feeData = [
  { name: 'Apr', collected: 480000, target: 520000 },
  { name: 'May', collected: 390000, target: 520000 },
  { name: 'Jun', collected: 220000, target: 520000 },
  { name: 'Jul', collected: 510000, target: 520000 },
  { name: 'Aug', collected: 430000, target: 520000 },
  { name: 'Sep', collected: 290000, target: 520000 },
]

const feeBreakdown = [
  { name: 'Paid', value: 3500000, color: 'hsl(142 71% 45%)' },
  { name: 'Pending', value: 850000, color: 'hsl(38 92% 50%)' },
  { name: 'Overdue', value: 250000, color: 'hsl(0 84% 60%)' },
]

const upcomingEvents = [
  { title: "PTM – Class 10 & 12", date: "19 Jul", time: "9:00 AM", type: "event" },
  { title: "Mid-term Exam Begins", date: "22 Jul", time: "8:00 AM", type: "exam" },
  { title: "Staff Salary Processing", date: "25 Jul", time: "—", type: "admin" },
  { title: "Independence Day Function", date: "15 Aug", time: "8:30 AM", type: "event" },
]

const recentActivity = [
  { title: "Fee Payment Received", desc: "Rahul Sharma (10-A) paid ₹12,000 via UPI", time: "10 mins ago", color: "text-emerald-600", bg: "bg-emerald-50", icon: CreditCard },
  { title: "New Admission Inquiry", desc: "For Class 5 — parent contacted via website form", time: "1 hour ago", color: "text-blue-600", bg: "bg-blue-50", icon: GraduationCap },
  { title: "Staff Leave Request", desc: "Mrs. Priya Gupta (Math Dept.) — sick leave, 2 days", time: "2 hours ago", color: "text-amber-600", bg: "bg-amber-50", icon: UserCheck },
  { title: "Exam Schedule Published", desc: "Mid-term schedule for Classes 8–10 sent to all parents", time: "Yesterday", color: "text-primary", bg: "bg-primary/10", icon: FileText },
  { title: "Bus Route Updated", desc: "Route 3 stop added: Sector 62, Noida", time: "Yesterday", color: "text-purple-600", bg: "bg-purple-50", icon: Bus },
]

export default function AdminDashboard() {
  const [selectedClass, setSelectedClass] = useState("all")
  const [isSmsOpen, setIsSmsOpen] = useState(false)
  const [isStudentOpen, setIsStudentOpen] = useState(false)
  const [isReportOpen, setIsReportOpen] = useState(false)
  const [isTeacherOpen, setIsTeacherOpen] = useState(false)

  const [teachers, setTeachers] = useState([
    { id: 1, name: "Arun Verma", subject: "Mathematics", present: true },
    { id: 2, name: "Sneha Gupta", subject: "Science", present: true },
    { id: 3, name: "Priya Sharma", subject: "English", present: false },
    { id: 4, name: "Rahul Singh", subject: "History", present: true },
    { id: 5, name: "Kavita Mehta", subject: "Computer Science", present: true },
  ])

  const handleSendSms = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success(`📱 SMS Alert sent to Class ${selectedClass === 'all' ? 'All' : selectedClass} parents`)
    setIsSmsOpen(false)
  }

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success("✅ Student enrolled. Admission No: SS/2025/086")
    setIsStudentOpen(false)
  }

  const handleGenerateReports = () => {
    const doc = new jsPDF()
    doc.setFont("helvetica", "bold")
    doc.setFontSize(16)
    doc.text("Smart School — Report Cards", 14, 20)
    doc.setFontSize(11)
    doc.setFont("helvetica", "normal")
    doc.text(`Class: ${selectedClass === 'all' ? 'All Classes' : 'Class ' + selectedClass}`, 14, 30)
    doc.text("Generated: " + new Date().toLocaleDateString('en-IN'), 14, 38)
    autoTable(doc, {
      startY: 48,
      head: [['Roll No', 'Student Name', 'Total %', 'Grade', 'Result']],
      body: [
        ['1', 'Aarav Kumar', '92.5%', 'A1', 'PASS'],
        ['2', 'Diya Sharma', '88.0%', 'A2', 'PASS'],
        ['3', 'Ishaan Singh', '76.4%', 'B1', 'PASS'],
        ['4', 'Kavya Patel', '95.2%', 'A1', 'PASS'],
        ['5', 'Rohan Verma', '82.1%', 'A2', 'PASS'],
        ['6', 'Simran Kaur', '71.3%', 'B2', 'PASS'],
      ],
      styles: { fontSize: 10 },
      headStyles: { fillColor: [33, 102, 237] },
    })
    doc.save(`Report_Cards_Class${selectedClass}.pdf`)
    toast.success("📄 Report cards downloaded as PDF")
    setIsReportOpen(false)
  }

  const handleTeacherAttendance = () => {
    const presentCount = teachers.filter(t => t.present).length
    toast.success(`✅ Staff attendance saved: ${presentCount}/${teachers.length} present`)
    setIsTeacherOpen(false)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6 md:space-y-8">

        {/* School identity banner */}
        <div className="rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border border-primary/15 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-xl bg-primary flex items-center justify-center shadow-md shadow-primary/30 shrink-0">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-base font-bold text-gray-900 leading-none">Sunrise Public School</p>
              <p className="text-xs text-gray-500 mt-0.5">Sector 18, Gurugram, Haryana · Academic Year 2025–26</p>
            </div>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse inline-block" />
              System Online
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-semibold">
              <MessageSquare className="h-3.5 w-3.5" />
              WhatsApp Active
            </span>
            <span className="text-xs text-gray-400 font-medium">Term 1 · Q2</span>
          </div>
        </div>

        {/* Page header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-gray-900">Dashboard Overview</h1>
            <p className="text-gray-500 mt-1 text-sm">Welcome back, Dr. Ramesh Kumar. Here's what's happening today — Thursday, 17 July 2025.</p>
          </div>
          <Select value={selectedClass} onValueChange={setSelectedClass}>
            <SelectTrigger className="w-full sm:w-[160px] bg-white text-sm">
              <SelectValue placeholder="Filter by Class" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Classes</SelectItem>
              <SelectItem value="12">Class 12</SelectItem>
              <SelectItem value="11">Class 11</SelectItem>
              <SelectItem value="10">Class 10</SelectItem>
              <SelectItem value="9">Class 9</SelectItem>
              <SelectItem value="8">Class 8</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Stat Cards — 2 cols mobile, 3 tablet, 6 desktop */}
        <div className="grid gap-3 sm:gap-4 grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
          {[
            { icon: Users, color: "text-primary", bg: "bg-primary/10", label: "Total Students", value: "850", badge: "+12", badgeColor: "text-emerald-600" },
            { icon: GraduationCap, color: "text-purple-500", bg: "bg-purple-50", label: "Teaching Staff", value: "45", badge: null, badgeColor: "" },
            { icon: UserCheck, color: "text-emerald-500", bg: "bg-emerald-50", label: "Today's Attendance", value: "94%", badge: "+2%", badgeColor: "text-emerald-600" },
            { icon: CreditCard, color: "text-white", bg: "bg-white/20", label: "Fee Collected", value: "₹35L", badge: "Term 1", badgeColor: "text-white/70", featured: true },
            { icon: AlertCircle, color: "text-rose-500", bg: "bg-rose-50", label: "Pending Dues", value: "₹8.5L", badge: "23 students", badgeColor: "text-rose-500" },
            { icon: TrendingUp, color: "text-blue-500", bg: "bg-blue-50", label: "New Admissions", value: "24", badge: "+5", badgeColor: "text-emerald-600" },
          ].map((card, i) => (
            <Card key={i} className={card.featured ? "bg-primary border-transparent text-primary-foreground" : ""}>
              <CardContent className="p-4 sm:p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className={`h-8 w-8 rounded-lg ${card.featured ? 'bg-white/20' : card.bg} flex items-center justify-center`}>
                    <card.icon className={`h-4 w-4 ${card.color}`} />
                  </div>
                  {card.badge && (
                    <span className={`text-xs font-semibold ${card.featured ? card.badgeColor : card.badgeColor}`}>
                      {card.badge}
                    </span>
                  )}
                </div>
                <p className={`text-xs font-medium mb-1 ${card.featured ? 'text-white/70' : 'text-gray-500'}`}>{card.label}</p>
                <h2 className={`text-2xl sm:text-3xl font-bold ${card.featured ? 'text-white' : 'text-gray-900'}`}>{card.value}</h2>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts row */}
        <div className="grid gap-5 lg:grid-cols-3">
          {/* Attendance chart */}
          <Card className="lg:col-span-1">
            <CardHeader className="pb-1 px-5 pt-5">
              <CardTitle className="text-sm font-semibold text-gray-700">Weekly Attendance</CardTitle>
              <p className="text-xs text-gray-400">Students vs. Teachers</p>
            </CardHeader>
            <CardContent className="px-3 pb-4">
              <div className="h-[220px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={attendanceData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 11 }} dy={8} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 11 }} domain={[80, 100]} width={28} />
                    <RechartsTooltip
                      formatter={(val, name) => [`${val}%`, name === 'students' ? 'Students' : 'Teachers']}
                      contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 20px -2px rgb(0 0 0 / 0.1)', fontSize: 12 }}
                    />
                    <Line type="monotone" dataKey="students" stroke="hsl(var(--primary))" strokeWidth={2.5} dot={{ r: 3, fill: 'hsl(var(--primary))' }} activeDot={{ r: 5 }} />
                    <Line type="monotone" dataKey="teachers" stroke="#a78bfa" strokeWidth={2} strokeDasharray="4 3" dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Fee chart */}
          <Card className="lg:col-span-1">
            <CardHeader className="pb-1 px-5 pt-5">
              <CardTitle className="text-sm font-semibold text-gray-700">Fee Collection</CardTitle>
              <p className="text-xs text-gray-400">Collected vs. Target (₹/month)</p>
            </CardHeader>
            <CardContent className="px-3 pb-4">
              <div className="h-[220px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={feeData} barGap={4}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 11 }} dy={8} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 11 }} tickFormatter={(v) => `₹${v / 1000}k`} width={38} />
                    <RechartsTooltip
                      formatter={(value) => [`₹${Number(value).toLocaleString('en-IN')}`, '']}
                      contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 20px -2px rgb(0 0 0 / 0.1)', fontSize: 12 }}
                      cursor={{ fill: '#F9FAFB' }}
                    />
                    <Bar dataKey="collected" name="Collected" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="target" name="Target" fill="#E5E7EB" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Pie chart */}
          <Card className="lg:col-span-1">
            <CardHeader className="pb-1 px-5 pt-5">
              <CardTitle className="text-sm font-semibold text-gray-700">Fee Status</CardTitle>
              <p className="text-xs text-gray-400">Term 1 breakdown</p>
            </CardHeader>
            <CardContent className="px-3 pb-4">
              <div className="h-[180px] w-full relative flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={feeBreakdown} cx="50%" cy="50%" innerRadius={55} outerRadius={75} paddingAngle={4} dataKey="value">
                      {feeBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <RechartsTooltip
                      formatter={(value) => `₹${(Number(value) / 100000).toFixed(1)}L`}
                      contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 20px -2px rgb(0 0 0 / 0.1)', fontSize: 12 }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
                  <span className="text-2xl font-bold text-gray-900">76%</span>
                  <span className="text-xs text-gray-400 font-medium">Collected</span>
                </div>
              </div>
              <div className="flex justify-center gap-5 mt-3">
                {feeBreakdown.map(d => (
                  <div key={d.name} className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full inline-block" style={{ background: d.color }}></span>
                    <span className="text-xs text-gray-500">{d.name}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bottom row */}
        <div className="grid gap-5 md:grid-cols-3">
          {/* Activity feed */}
          <Card className="md:col-span-2">
            <CardHeader className="px-5 pt-5 pb-3 flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-semibold text-gray-700">Recent Activity</CardTitle>
              <button className="text-xs text-primary font-semibold hover:underline">View all</button>
            </CardHeader>
            <CardContent className="px-5 pb-5">
              <div className="space-y-4">
                {recentActivity.map((item, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${item.bg}`}>
                      <item.icon className={`h-4 w-4 ${item.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 truncate">{item.title}</p>
                      <p className="text-sm text-gray-500 leading-snug">{item.desc}</p>
                    </div>
                    <p className="text-xs font-medium text-gray-400 shrink-0 mt-0.5">{item.time}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Right column: upcoming + quick actions */}
          <div className="space-y-5">
            {/* Upcoming Events */}
            <Card>
              <CardHeader className="px-5 pt-5 pb-2">
                <CardTitle className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-primary" />
                  Upcoming Events
                </CardTitle>
              </CardHeader>
              <CardContent className="px-5 pb-4">
                <div className="space-y-3">
                  {upcomingEvents.map((event, i) => (
                    <div key={i} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                      <div className="text-center min-w-[40px]">
                        <p className="text-xs font-bold text-primary leading-none">{event.date.split(' ')[0]}</p>
                        <p className="text-[10px] text-gray-400 font-medium">{event.date.split(' ')[1]}</p>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-gray-800 truncate">{event.title}</p>
                        <p className="text-[11px] text-gray-400">{event.time}</p>
                      </div>
                      <Badge variant="secondary" className="text-[10px] shrink-0 py-0.5">
                        {event.type}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader className="px-5 pt-5 pb-2">
                <CardTitle className="text-sm font-semibold text-gray-700">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="px-4 pb-4 space-y-2">
                {/* Send SMS */}
                <Dialog open={isSmsOpen} onOpenChange={setIsSmsOpen}>
                  <DialogTrigger asChild>
                    <button className="w-full flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-sm hover:bg-primary/5 hover:border-primary/30 hover:text-primary transition-all group text-left">
                      <Megaphone className="h-4 w-4 text-gray-400 group-hover:text-primary transition-colors" />
                      Send SMS / WhatsApp Alert
                    </button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Send Broadcast</DialogTitle>
                      <DialogDescription>Send an instant SMS or WhatsApp alert to parents.</DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleSendSms} className="space-y-4 pt-2">
                      <div className="space-y-2">
                        <Label>Target Audience</Label>
                        <Select value={selectedClass} onValueChange={setSelectedClass}>
                          <SelectTrigger><SelectValue /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Classes (850 parents)</SelectItem>
                            <SelectItem value="12">Class 12 (120 parents)</SelectItem>
                            <SelectItem value="10">Class 10 (180 parents)</SelectItem>
                            <SelectItem value="9">Class 9 (175 parents)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Message</Label>
                        <Textarea placeholder="Type your message here..." className="min-h-[100px] resize-none" required />
                      </div>
                      <Button type="submit" className="w-full">Send Now</Button>
                    </form>
                  </DialogContent>
                </Dialog>

                {/* Staff attendance */}
                <Dialog open={isTeacherOpen} onOpenChange={setIsTeacherOpen}>
                  <DialogTrigger asChild>
                    <button className="w-full flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-sm hover:bg-primary/5 hover:border-primary/30 hover:text-primary transition-all group text-left">
                      <UserCheck className="h-4 w-4 text-gray-400 group-hover:text-primary transition-colors" />
                      Mark Staff Attendance
                    </button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Staff Attendance — Today</DialogTitle>
                      <DialogDescription>Mark daily attendance for teaching staff.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-3 pt-2">
                      {teachers.map((teacher, idx) => (
                        <div key={teacher.id} className="flex items-center justify-between p-3 border border-gray-100 rounded-xl bg-gray-50">
                          <div>
                            <p className="text-sm font-semibold text-gray-900">{teacher.name}</p>
                            <p className="text-xs text-gray-500">{teacher.subject}</p>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <span className={`text-xs font-medium ${teacher.present ? 'text-emerald-600' : 'text-rose-500'}`}>
                              {teacher.present ? 'Present' : 'Absent'}
                            </span>
                            <Switch
                              checked={teacher.present}
                              onCheckedChange={(checked) => {
                                const updated = [...teachers]
                                updated[idx] = { ...updated[idx], present: checked }
                                setTeachers(updated)
                              }}
                            />
                          </div>
                        </div>
                      ))}
                      <Button onClick={handleTeacherAttendance} className="w-full mt-1">Save Attendance</Button>
                    </div>
                  </DialogContent>
                </Dialog>

                {/* Generate report cards */}
                <Dialog open={isReportOpen} onOpenChange={setIsReportOpen}>
                  <DialogTrigger asChild>
                    <button className="w-full flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-sm hover:bg-primary/5 hover:border-primary/30 hover:text-primary transition-all group text-left">
                      <FileText className="h-4 w-4 text-gray-400 group-hover:text-primary transition-colors" />
                      Generate Report Cards
                    </button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Generate Report Cards</DialogTitle>
                      <DialogDescription>Create bulk PDF report cards for a class.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 pt-2">
                      <div className="space-y-2">
                        <Label>Select Class</Label>
                        <Select value={selectedClass} onValueChange={setSelectedClass}>
                          <SelectTrigger><SelectValue /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="12">Class 12-Science</SelectItem>
                            <SelectItem value="10">Class 10-A</SelectItem>
                            <SelectItem value="9">Class 9-A</SelectItem>
                            <SelectItem value="8">Class 8-A</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Select Term</Label>
                        <Select defaultValue="term1">
                          <SelectTrigger><SelectValue /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="term1">Term 1 (Mid-term)</SelectItem>
                            <SelectItem value="term2">Term 2 (Finals)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <Button onClick={handleGenerateReports} className="w-full">
                        <FileText className="h-4 w-4 mr-2" /> Download PDF
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>

                {/* Add student */}
                <Dialog open={isStudentOpen} onOpenChange={setIsStudentOpen}>
                  <DialogTrigger asChild>
                    <button className="w-full flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-sm hover:bg-primary/5 hover:border-primary/30 hover:text-primary transition-all group text-left">
                      <Plus className="h-4 w-4 text-gray-400 group-hover:text-primary transition-colors" />
                      Enroll New Student
                    </button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>New Admission</DialogTitle>
                      <DialogDescription>Enter basic details to enroll a new student.</DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleAddStudent} className="space-y-4 pt-2">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2 col-span-2">
                          <Label>Full Name</Label>
                          <Input placeholder="Student full name" required />
                        </div>
                        <div className="space-y-2">
                          <Label>Admit to Class</Label>
                          <Select defaultValue="1">
                            <SelectTrigger><SelectValue /></SelectTrigger>
                            <SelectContent>
                              {[...Array(12)].map((_, i) => (
                                <SelectItem key={i + 1} value={`${i + 1}`}>Class {i + 1}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label>Date of Birth</Label>
                          <Input type="date" required />
                        </div>
                        <div className="space-y-2 col-span-2">
                          <Label>Parent WhatsApp Number</Label>
                          <Input type="tel" placeholder="+91 98765 43210" required />
                        </div>
                      </div>
                      <Button type="submit" className="w-full">Save & Enroll</Button>
                    </form>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
