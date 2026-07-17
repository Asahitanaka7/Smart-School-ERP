import { DashboardLayout } from "@/components/layout/DashboardLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar as CalendarIcon, Download, Clock, BookOpen, MapPin, Printer } from "lucide-react"
import { toast } from "sonner"
import jsPDF from "jspdf"
import autoTable from 'jspdf-autotable'

const timetable = [
  { period: "1st", time: "08:00 AM - 08:45 AM", subject: "Mathematics", room: "Room 102" },
  { period: "2nd", time: "08:45 AM - 09:30 AM", subject: "Science", room: "Lab A" },
  { period: "3rd", time: "09:30 AM - 10:15 AM", subject: "English", room: "Room 102" },
  { period: "Break", time: "10:15 AM - 10:30 AM", subject: "Recess", room: "-" },
  { period: "4th", time: "10:30 AM - 11:15 AM", subject: "Social Studies", room: "Room 102" },
]

export default function StudentPanel() {
  
  const generateIDCard = () => {
    const doc = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: [54, 86] // CR80 standard ID card size
    });

    // Background
    doc.setFillColor(33, 102, 237); // Primary color
    doc.rect(0, 0, 54, 15, "F");
    
    // Header text
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.text("SMART SCHOOL", 27, 10, { align: "center" });

    // Photo placeholder box
    doc.setFillColor(230, 230, 230);
    doc.rect(17, 20, 20, 25, "F");
    
    // Details
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(10);
    doc.text("Rahul Sharma", 27, 52, { align: "center" });
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7);
    doc.text("Class: 10-A", 10, 60);
    doc.text("Roll No: 15", 10, 64);
    doc.text("DOB: 12/04/2010", 10, 68);
    doc.text("Blood Grp: O+", 10, 72);
    
    // Footer
    doc.setFillColor(33, 102, 237);
    doc.rect(0, 80, 54, 6, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(5);
    doc.text("Valid till: Mar 2026", 27, 84, { align: "center" });

    doc.save("Student_ID_Rahul_Sharma.pdf");
    toast.success("ID Card downloaded");
  }

  const generateReportCard = () => {
    const doc = new jsPDF();
    
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text("SMART SCHOOL", 105, 20, { align: "center" });
    doc.setFontSize(12);
    doc.text("Academic Report Card - Term 1", 105, 28, { align: "center" });
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text("Student Name: Rahul Sharma", 14, 45);
    doc.text("Class: 10-A", 14, 52);
    doc.text("Roll No: 15", 150, 45);
    doc.text("Session: 2025-26", 150, 52);
    
    autoTable(doc, {
      startY: 60,
      head: [['Subject', 'Max Marks', 'Obtained', 'Grade']],
      body: [
        ['English', '100', '85', 'A2'],
        ['Hindi', '100', '78', 'B1'],
        ['Mathematics', '100', '95', 'A1'],
        ['Science', '100', '88', 'A2'],
        ['Social Science', '100', '82', 'A2'],
      ],
      theme: 'grid',
      headStyles: { fillColor: [33, 102, 237] }
    });
    
    const finalY = (doc as any).lastAutoTable.finalY || 120;
    
    doc.setFont("helvetica", "bold");
    doc.text("Total Percentage: 85.6%", 14, finalY + 10);
    doc.text("Result: PASS", 14, finalY + 18);
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.text("Class Teacher Signature", 14, finalY + 40);
    doc.text("Principal Signature", 150, finalY + 40);

    doc.save("Report_Card_Term1_Rahul.pdf");
    toast.success("Report card downloaded");
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20 border-2 border-white shadow-md">
              <AvatarImage src="https://i.pravatar.cc/150?u=a042581f4e29026024d" />
              <AvatarFallback>RS</AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-gray-900">Rahul Sharma</h1>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">Class 10-A</Badge>
                <Badge variant="outline" className="text-gray-500">Roll No: 15</Badge>
              </div>
            </div>
          </div>
          <Button onClick={generateIDCard} variant="outline" className="shrink-0 bg-white hover:bg-gray-50 border-gray-200">
            <Printer className="mr-2 h-4 w-4" />
            Download ID Card
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="md:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg">Recent Homework</CardTitle>
              <Button variant="link" className="text-primary p-0 h-auto font-medium">View All</Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 mt-2">
                {[
                  { subject: "Mathematics", desc: "Exercise 4.2 - Quadratic Equations", due: "Tomorrow", status: "Pending", color: "warning" },
                  { subject: "Science", desc: "Draw human digestive system", due: "Today", status: "Completed", color: "success" },
                  { subject: "English", desc: "Essay on 'Digital India'", due: "12 Oct", status: "Completed", color: "success" },
                ].map((hw, i) => (
                  <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-xl border border-gray-100 bg-gray-50/50 hover:bg-gray-50 transition-colors gap-3 sm:gap-0">
                    <div className="flex items-start sm:items-center gap-3">
                      <div className="p-2 bg-white rounded-lg shadow-sm border border-gray-100 shrink-0">
                        <BookOpen className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-gray-900">{hw.subject}</p>
                        <p className="text-xs text-gray-500 line-clamp-1">{hw.desc}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 sm:shrink-0 ml-11 sm:ml-0">
                      <span className="text-xs font-medium flex items-center text-gray-500 bg-white px-2 py-1 rounded-md border border-gray-100">
                        <Clock className="mr-1.5 h-3 w-3" /> {hw.due}
                      </span>
                      <Badge variant={hw.color as any} className="w-20 justify-center">{hw.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Attendance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-center py-4">
                  <div className="relative flex h-28 w-28 items-center justify-center rounded-full border-8 border-primary/10">
                    <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="46" fill="transparent" stroke="hsl(var(--primary))" strokeWidth="8" strokeDasharray="289" strokeDashoffset="28" strokeLinecap="round"/>
                    </svg>
                    <div className="text-center">
                      <span className="text-2xl font-bold text-gray-900">92%</span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-center mt-2 border-t border-gray-100 pt-4">
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-1">Present</p>
                    <p className="text-lg font-bold text-emerald-600">184</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-1">Absent</p>
                    <p className="text-lg font-bold text-rose-600">16</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-gray-500 uppercase tracking-wider">Today's Schedule</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-gray-50">
                  {timetable.map((t, i) => (
                    <div key={i} className={`flex items-center justify-between px-6 py-3 ${t.subject === 'Recess' ? 'bg-gray-50/80' : ''}`}>
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-semibold text-gray-400 w-8">{t.period}</span>
                        <div>
                          <p className="text-sm font-semibold text-gray-900">{t.subject}</p>
                          <p className="text-[10px] text-gray-500">{t.time}</p>
                        </div>
                      </div>
                      {t.room !== '-' && (
                        <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded flex items-center gap-1">
                          <MapPin className="h-3 w-3" /> {t.room}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Term 1 Results</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Subject</TableHead>
                    <TableHead>Max Marks</TableHead>
                    <TableHead>Marks Obtained</TableHead>
                    <TableHead>Grade</TableHead>
                    <TableHead className="text-right">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    { sub: "English", max: 100, got: 85, grade: "A2" },
                    { sub: "Hindi", max: 100, got: 78, grade: "B1" },
                    { sub: "Mathematics", max: 100, got: 95, grade: "A1" },
                    { sub: "Science", max: 100, got: 88, grade: "A2" },
                    { sub: "Social Science", max: 100, got: 82, grade: "A2" },
                  ].map((row, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-medium text-gray-900">{row.sub}</TableCell>
                      <TableCell className="text-gray-500">{row.max}</TableCell>
                      <TableCell className="font-bold text-gray-900">{row.got}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="font-bold">{row.grade}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Badge variant="default" className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">Pass</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-between rounded-xl bg-gradient-to-r from-primary/5 to-blue-500/5 p-4 sm:p-6 border border-primary/10 gap-4">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Total Percentage</p>
                <p className="text-3xl font-extrabold text-primary">85.6%</p>
              </div>
              <Button onClick={generateReportCard} className="w-full sm:w-auto shadow-sm">
                <Download className="mr-2 h-4 w-4" /> Download Report Card
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}