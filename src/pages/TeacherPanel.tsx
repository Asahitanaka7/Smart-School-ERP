import { DashboardLayout } from "@/components/layout/DashboardLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CheckCircle2, Circle, Upload, Save, User, Mail, Phone, Book } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"

const initialStudents = [
  { id: 1, roll: "01", name: "Aarav Sharma", status: "present" },
  { id: 2, roll: "02", name: "Ananya Patel", status: "present" },
  { id: 3, roll: "03", name: "Dhruv Verma", status: "absent" },
  { id: 4, roll: "04", name: "Ishaan Kumar", status: "present" },
  { id: 5, roll: "05", name: "Kavya Singh", status: "present" },
]

export default function TeacherPanel() {
  const [activeTab, setActiveTab] = useState("attendance")
  const [students, setStudents] = useState(initialStudents)
  
  // Marks state
  const [marks, setMarks] = useState<Record<number, string>>({})

  // Handlers
  const toggleAttendance = (id: number, status: 'present' | 'absent') => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, status } : s))
  }

  const markAllPresent = () => {
    setStudents(prev => prev.map(s => ({ ...s, status: 'present' })))
    toast.success("All students marked present")
  }

  const submitAttendance = () => {
    toast.success("Attendance submitted for Class 10-A")
  }

  const handlePublishHomework = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success("Assignment published successfully to Class 10-A")
    const form = e.target as HTMLFormElement
    form.reset()
  }

  const handleSaveMarksDraft = () => {
    toast.info("Marks saved as draft")
  }

  const handleSubmitMarks = () => {
    toast.success("Marks submitted to admin for review")
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">Teacher Portal</h1>
          <p className="text-gray-500 mt-1">Manage attendance, assignments and marks for your classes.</p>
        </div>

        <div className="flex border-b border-gray-200 overflow-x-auto scrollbar-none">
          <button 
            onClick={() => setActiveTab("attendance")}
            className={`px-4 py-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${activeTab === 'attendance' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
          >
            Mark Attendance
          </button>
          <button 
            onClick={() => setActiveTab("homework")}
            className={`px-4 py-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${activeTab === 'homework' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
          >
            Upload Homework
          </button>
          <button 
            onClick={() => setActiveTab("marks")}
            className={`px-4 py-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${activeTab === 'marks' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
          >
            Enter Marks
          </button>
          <button 
            onClick={() => setActiveTab("profile")}
            className={`px-4 py-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${activeTab === 'profile' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
          >
            My Profile
          </button>
        </div>

        {activeTab === "attendance" && (
          <Card className="border-t-4 border-t-primary shadow-md">
            <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4">
              <div>
                <CardTitle>Mark Attendance</CardTitle>
                <p className="text-sm font-medium text-gray-500 mt-1">Class 10-A • Today</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={markAllPresent}>Mark All Present</Button>
                <Button onClick={submitAttendance}><Save className="mr-2 h-4 w-4"/> Submit</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border border-gray-100 overflow-hidden">
                <Table>
                  <TableHeader className="bg-gray-50">
                    <TableRow>
                      <TableHead className="w-20 font-semibold">Roll No</TableHead>
                      <TableHead className="font-semibold">Student Name</TableHead>
                      <TableHead className="font-semibold">Status</TableHead>
                      <TableHead className="text-right font-semibold">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {students.map((s) => (
                      <TableRow key={s.id}>
                        <TableCell className="font-medium text-gray-500">{s.roll}</TableCell>
                        <TableCell className="font-semibold text-gray-900">{s.name}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className={s.status === 'present' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-rose-50 text-rose-700 border-rose-200'}>
                            <span className="capitalize">{s.status}</span>
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button 
                              onClick={() => toggleAttendance(s.id, 'present')}
                              className={`p-1.5 rounded-md transition-colors ${s.status === 'present' ? 'bg-emerald-500 text-white shadow-sm' : 'text-gray-400 hover:bg-gray-100'}`}
                            >
                              <CheckCircle2 className="h-5 w-5" />
                            </button>
                            <button 
                              onClick={() => toggleAttendance(s.id, 'absent')}
                              className={`p-1.5 rounded-md transition-colors ${s.status === 'absent' ? 'bg-rose-500 text-white shadow-sm' : 'text-gray-400 hover:bg-gray-100'}`}
                            >
                              <Circle className="h-5 w-5" />
                            </button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === "homework" && (
          <Card className="max-w-2xl border-t-4 border-t-primary shadow-md">
            <CardHeader>
              <CardTitle>Create Assignment</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handlePublishHomework} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Class</Label>
                    <Select defaultValue="10a">
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="10a">Class 10-A</SelectItem>
                        <SelectItem value="10b">Class 10-B</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Subject</Label>
                    <Select defaultValue="math">
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="math">Mathematics</SelectItem>
                        <SelectItem value="phy">Physics</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Assignment Title</Label>
                  <Input placeholder="e.g. Chapter 4 Exercises" required />
                </div>
                <div className="space-y-2">
                  <Label>Instructions</Label>
                  <Textarea placeholder="Add detailed instructions..." className="min-h-[120px]" required />
                </div>
                <div className="space-y-2">
                  <Label>Due Date</Label>
                  <Input type="date" required />
                </div>
                <div className="pt-2">
                  <Button type="submit" className="w-full h-11"><Upload className="mr-2 h-4 w-4"/> Publish Assignment</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {activeTab === "marks" && (
          <Card className="border-t-4 border-t-primary shadow-md">
            <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4">
              <div>
                <CardTitle>Enter Exam Marks</CardTitle>
                <p className="text-sm font-medium text-gray-500 mt-1">Class 10-A • Term 1 • Mathematics</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={handleSaveMarksDraft}><Save className="mr-2 h-4 w-4"/> Save Draft</Button>
                <Button onClick={handleSubmitMarks}>Submit to Admin</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border border-gray-100 overflow-hidden">
                <Table>
                  <TableHeader className="bg-gray-50">
                    <TableRow>
                      <TableHead className="w-20 font-semibold">Roll No</TableHead>
                      <TableHead className="font-semibold">Student Name</TableHead>
                      <TableHead className="w-32 text-center font-semibold">Max Marks</TableHead>
                      <TableHead className="w-40 text-center font-semibold">Marks Obtained</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {students.map((s) => (
                      <TableRow key={s.id}>
                        <TableCell className="font-medium text-gray-500">{s.roll}</TableCell>
                        <TableCell className="font-semibold text-gray-900">{s.name}</TableCell>
                        <TableCell className="text-center text-gray-500 font-medium">100</TableCell>
                        <TableCell className="text-center">
                          <Input 
                            type="number" 
                            min="0" 
                            max="100" 
                            className="w-24 text-center mx-auto" 
                            placeholder="-"
                            value={marks[s.id] || ""}
                            onChange={(e) => setMarks({...marks, [s.id]: e.target.value})}
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === "profile" && (
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="md:col-span-1 shadow-sm border-gray-200">
              <CardContent className="pt-6 text-center">
                <div className="mx-auto w-24 h-24 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4 text-3xl font-bold">
                  SG
                </div>
                <h2 className="text-xl font-bold text-gray-900">Mrs. Sneha Gupta</h2>
                <p className="text-sm text-gray-500 mt-1 mb-4">Senior Teacher - Mathematics</p>
                <Badge variant="outline" className="bg-gray-50 border-gray-200 text-gray-600">ID: TCH-2018-45</Badge>
              </CardContent>
            </Card>

            <Card className="md:col-span-2 shadow-sm border-gray-200">
              <CardHeader>
                <CardTitle className="text-lg">Contact & Assignment Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex gap-3 items-start">
                    <Mail className="h-5 w-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Email</p>
                      <p className="text-sm text-gray-500">sneha.gupta@smartschool.in</p>
                    </div>
                  </div>
                  <div className="flex gap-3 items-start">
                    <Phone className="h-5 w-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Phone</p>
                      <p className="text-sm text-gray-500">+91 98765 43210</p>
                    </div>
                  </div>
                  <div className="flex gap-3 items-start">
                    <User className="h-5 w-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Class Teacher</p>
                      <p className="text-sm text-gray-500">Class 10-A</p>
                    </div>
                  </div>
                  <div className="flex gap-3 items-start">
                    <Book className="h-5 w-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Subjects Assigned</p>
                      <div className="flex gap-2 mt-1 flex-wrap">
                        <Badge variant="secondary" className="font-normal text-xs">Mathematics (10-A, 10-B)</Badge>
                        <Badge variant="secondary" className="font-normal text-xs">Physics (9-A)</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}