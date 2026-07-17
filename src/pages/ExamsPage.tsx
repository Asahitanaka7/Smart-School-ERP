import { useState } from "react"
import { DashboardLayout } from "@/components/layout/DashboardLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { FileText, Calendar, Trophy, ClipboardList, Download, BarChart2, CheckCircle2 } from "lucide-react"
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip as RechartsTooltip, Bar, Cell } from "recharts"
import jsPDF from "jspdf"
import { toast } from "sonner"

const upcomingExams = [
  { subject: "Mathematics", class: "Class 10", date: "Jan 15, 2026", time: "9:00 AM", room: "Hall A", type: "Mid-Term" },
  { subject: "Science", class: "Class 10", date: "Jan 17, 2026", time: "9:00 AM", room: "Hall B", type: "Mid-Term" },
  { subject: "English", class: "Class 10", date: "Jan 19, 2026", time: "9:00 AM", room: "Hall A", type: "Mid-Term" },
  { subject: "Social Studies", class: "Class 10", date: "Jan 21, 2026", time: "10:00 AM", room: "Room 12", type: "Mid-Term" },
  { subject: "Hindi", class: "Class 10", date: "Jan 23, 2026", time: "9:00 AM", room: "Hall A", type: "Mid-Term" },
  { subject: "Computer Science", class: "Class 10", date: "Jan 25, 2026", time: "11:00 AM", room: "Lab 1", type: "Practical" },
]

const studentResults = [
  { rank: 1, name: "Ananya Sharma", roll: "1001", eng: 92, math: 98, sci: 95, sst: 88, hin: 90, total: 463, percent: 92.6, grade: "A1" },
  { rank: 2, name: "Vikram Patel", roll: "1002", eng: 88, math: 95, sci: 92, sst: 85, hin: 89, total: 449, percent: 89.8, grade: "A2" },
  { rank: 3, name: "Meera Iyer", roll: "1003", eng: 90, math: 85, sci: 88, sst: 92, hin: 85, total: 440, percent: 88.0, grade: "A2" },
  { rank: 4, name: "Rahul Verma", roll: "1004", eng: 75, math: 92, sci: 85, sst: 78, hin: 82, total: 412, percent: 82.4, grade: "B1" },
  { rank: 5, name: "Pooja Kapoor", roll: "1005", eng: 85, math: 78, sci: 80, sst: 88, hin: 75, total: 406, percent: 81.2, grade: "B1" },
  { rank: 6, name: "Karan Johar", roll: "1006", eng: 72, math: 65, sci: 70, sst: 75, hin: 68, total: 350, percent: 70.0, grade: "B2" },
]

const radarData = [
  { subject: "English", classAvg: 83, topScore: 95 },
  { subject: "Math", classAvg: 78, topScore: 100 },
  { subject: "Science", classAvg: 80, topScore: 98 },
  { subject: "Social", classAvg: 85, topScore: 96 },
  { subject: "Hindi", classAvg: 82, topScore: 94 },
]

const barData = [
  { name: '90-100%', students: 12 },
  { name: '80-89%', students: 25 },
  { name: '70-79%', students: 15 },
  { name: '60-69%', students: 5 },
  { name: '<60%', students: 3 },
];

export default function ExamsPage() {
  const [activeTab, setActiveTab] = useState("schedule")

  const handleDownloadHallTickets = () => {
    const doc = new jsPDF();
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("SMART SCHOOL - HALL TICKETS", 105, 20, { align: "center" });
    
    doc.setFontSize(12);
    doc.text("Mid-Term Examination 2025-26", 105, 28, { align: "center" });
    
    // Create a mock hall ticket layout
    doc.setLineWidth(0.5);
    doc.rect(14, 40, 182, 100);
    
    doc.setFontSize(14);
    doc.text("HALL TICKET", 105, 50, { align: "center" });
    
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text("Student Name: Ananya Sharma", 20, 65);
    doc.text("Class: 10-A", 20, 75);
    doc.text("Roll No: 1001", 140, 65);
    
    doc.line(14, 85, 196, 85);
    
    doc.setFont("helvetica", "bold");
    doc.text("Subject", 20, 95);
    doc.text("Date", 80, 95);
    doc.text("Time", 140, 95);
    
    doc.setFont("helvetica", "normal");
    let y = 105;
    upcomingExams.slice(0, 3).forEach(exam => {
      doc.text(exam.subject, 20, y);
      doc.text(exam.date, 80, y);
      doc.text(exam.time, 140, y);
      y += 10;
    });
    
    doc.save("Hall_Tickets_Class10.pdf");
    toast.success("Hall tickets generated and downloaded");
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">Exam Management</h1>
            <p className="text-gray-500 mt-1">Schedule exams, track results, and analyze performance.</p>
          </div>
          {activeTab === "schedule" && (
            <Button onClick={handleDownloadHallTickets} className="shadow-sm">
              <Download className="mr-2 h-4 w-4" /> Download Hall Tickets
            </Button>
          )}
        </div>

        <div className="grid gap-4 sm:gap-6 grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Upcoming Exams", value: "6", icon: Calendar, color: "text-blue-600", bg: "bg-blue-50" },
            { label: "Exams This Month", value: "18", icon: FileText, color: "text-purple-600", bg: "bg-purple-50" },
            { label: "Avg Pass Rate", value: "93.8%", icon: ClipboardList, color: "text-emerald-600", bg: "bg-emerald-50" },
            { label: "Top Scorer", value: "92.6%", icon: Trophy, color: "text-amber-600", bg: "bg-amber-50" },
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

        {/* Tab Switcher */}
        <div className="flex border-b border-gray-200 bg-white rounded-t-xl px-2 pt-2 gap-1 overflow-x-auto scrollbar-none">
          {[
            { id: "schedule", label: "Exam Schedule", icon: Calendar },
            { id: "results", label: "Mark Sheets", icon: FileText },
            { id: "analytics", label: "Performance Analytics", icon: BarChart2 },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-bold border-b-2 transition-all whitespace-nowrap ${
                activeTab === tab.id 
                  ? 'border-primary text-primary bg-primary/5 rounded-t-lg' 
                  : 'border-transparent text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-t-lg'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content based on tab */}
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
          
          {activeTab === "schedule" && (
            <Card className="shadow-sm border-gray-200 border-t-0 rounded-t-none">
              <CardHeader className="border-b border-gray-100 pb-4 bg-white">
                <CardTitle className="text-lg">Class 10 - Mid Term Schedule</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-gray-100">
                  {upcomingExams.map((exam) => (
                    <div key={exam.subject} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-6 hover:bg-gray-50 transition-colors gap-4">
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                          <Calendar className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900 text-base">{exam.subject}</h3>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-sm text-gray-500 font-medium">
                            <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> {exam.date}</span>
                            <span className="hidden sm:inline">•</span>
                            <span>{exam.time}</span>
                            <span className="hidden sm:inline">•</span>
                            <span>Room: {exam.room}</span>
                          </div>
                        </div>
                      </div>
                      <Badge className="w-fit font-bold shadow-sm" variant={exam.type === "Practical" ? "secondary" : "default"}>
                        {exam.type}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === "results" && (
            <Card className="shadow-sm border-gray-200 border-t-0 rounded-t-none">
              <CardHeader className="flex flex-row items-center justify-between border-b border-gray-100 pb-4 bg-white">
                <CardTitle className="text-lg">Class 10-A Master Sheet</CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 shadow-sm"
                  onClick={() => {
                    const rows = [
                      "Rank,Student,English,Math,Science,SST,Hindi,Total,%,Grade",
                      "1,Kavya Patel,92,98,95,90,93,468,93.6,A1",
                      "2,Aarav Sharma,88,95,90,85,87,445,89.0,A2",
                      "3,Diya Singh,85,88,87,82,86,428,85.6,A2",
                      "4,Rohan Verma,80,85,82,79,81,407,81.4,B1",
                      "5,Ishaan Kumar,78,80,75,77,79,389,77.8,B2",
                    ].join("\n");
                    const blob = new Blob([rows], { type: "text/csv" });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement("a");
                    a.href = url;
                    a.download = "Class_10A_Results.csv";
                    a.click();
                    URL.revokeObjectURL(url);
                    toast.success("Results exported as CSV");
                  }}
                >
                  <Download className="mr-2 h-3 w-3" /> Export CSV
                </Button>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader className="bg-gray-50">
                      <TableRow>
                        <TableHead className="font-bold py-4">Rank</TableHead>
                        <TableHead className="font-bold min-w-[150px]">Student Name</TableHead>
                        <TableHead className="font-bold text-center">Eng</TableHead>
                        <TableHead className="font-bold text-center">Math</TableHead>
                        <TableHead className="font-bold text-center">Sci</TableHead>
                        <TableHead className="font-bold text-center">SST</TableHead>
                        <TableHead className="font-bold text-center">Hin</TableHead>
                        <TableHead className="font-bold text-center border-l border-gray-200">Total</TableHead>
                        <TableHead className="font-bold text-center">%</TableHead>
                        <TableHead className="font-bold text-right pr-6">Grade</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {studentResults.map((s) => (
                        <TableRow key={s.roll} className="hover:bg-gray-50/50">
                          <TableCell>
                            <div className={`h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold ${s.rank <= 3 ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-500'}`}>
                              {s.rank}
                            </div>
                          </TableCell>
                          <TableCell>
                            <p className="font-bold text-gray-900">{s.name}</p>
                            <p className="text-[10px] text-gray-500 font-semibold">Roll: {s.roll}</p>
                          </TableCell>
                          <TableCell className="text-center font-medium text-gray-600">{s.eng}</TableCell>
                          <TableCell className="text-center font-medium text-gray-600">{s.math}</TableCell>
                          <TableCell className="text-center font-medium text-gray-600">{s.sci}</TableCell>
                          <TableCell className="text-center font-medium text-gray-600">{s.sst}</TableCell>
                          <TableCell className="text-center font-medium text-gray-600">{s.hin}</TableCell>
                          <TableCell className="text-center font-bold text-gray-900 border-l border-gray-100">{s.total}</TableCell>
                          <TableCell className="text-center font-bold text-primary">{s.percent}%</TableCell>
                          <TableCell className="text-right pr-6">
                            <Badge variant={s.grade.startsWith('A') ? 'default' : 'secondary'} className={`font-bold shadow-sm ${s.grade.startsWith('A') ? 'bg-emerald-500 hover:bg-emerald-600' : ''}`}>
                              {s.grade}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === "analytics" && (
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="shadow-sm border-gray-200">
                <CardHeader className="border-b border-gray-100 pb-4">
                  <CardTitle className="text-lg">Class Performance Radar</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                        <PolarGrid stroke="#E5E7EB" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#4B5563', fontSize: 12, fontWeight: 600 }} />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#9CA3AF', fontSize: 10 }} />
                        <Radar name="Class Average" dataKey="classAvg" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.4} strokeWidth={2} />
                        <Radar name="Top Score" dataKey="topScore" stroke="#10B981" fill="#10B981" fillOpacity={0.2} strokeWidth={2} />
                        <RechartsTooltip contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB', fontWeight: 'bold' }} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex justify-center gap-6 mt-2 text-sm font-semibold text-gray-600">
                    <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-primary/60 border border-primary"></div> Class Average</div>
                    <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-emerald-400/40 border border-emerald-500"></div> Top Score</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-sm border-gray-200">
                <CardHeader className="border-b border-gray-100 pb-4">
                  <CardTitle className="text-lg">Grade Distribution</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={barData} layout="vertical" margin={{ top: 0, right: 30, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E5E7EB" />
                        <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: '#6B7280' }} />
                        <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#4B5563', fontWeight: 600 }} width={60} />
                        <RechartsTooltip cursor={{ fill: '#F3F4F6' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', fontWeight: 'bold' }} />
                        <Bar dataKey="students" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} maxBarSize={40}>
                          {barData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index === 0 ? '#10B981' : index === 1 ? 'hsl(var(--primary))' : index === 4 ? '#EF4444' : '#60A5FA'} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}