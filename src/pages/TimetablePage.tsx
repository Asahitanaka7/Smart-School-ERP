import { DashboardLayout } from "@/components/layout/DashboardLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CalendarDays, MapPin } from "lucide-react"

const periods = ["Period 1\n8:00–8:45", "Period 2\n8:45–9:30", "Period 3\n9:30–10:15", "Break\n10:15–10:30", "Period 4\n10:30–11:15", "Period 5\n11:15–12:00", "Lunch\n12:00–12:45", "Period 6\n12:45–1:30", "Period 7\n1:30–2:15", "Period 8\n2:15–3:00"]

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]

const subjectColors: Record<string, string> = {
  Mathematics: "bg-blue-100 text-blue-800 border-blue-200 hover:bg-blue-200",
  Science: "bg-emerald-100 text-emerald-800 border-emerald-200 hover:bg-emerald-200",
  English: "bg-purple-100 text-purple-800 border-purple-200 hover:bg-purple-200",
  Hindi: "bg-orange-100 text-orange-800 border-orange-200 hover:bg-orange-200",
  "Social Studies": "bg-rose-100 text-rose-800 border-rose-200 hover:bg-rose-200",
  "Computer Science": "bg-cyan-100 text-cyan-800 border-cyan-200 hover:bg-cyan-200",
  "Physical Education": "bg-lime-100 text-lime-800 border-lime-200 hover:bg-lime-200",
  Art: "bg-pink-100 text-pink-800 border-pink-200 hover:bg-pink-200",
}

const timetable: Record<string, string[]> = {
  Monday:    ["Mathematics", "Science",       "English",          "Break", "Hindi",            "Social Studies",   "Lunch", "Computer Science",  "Physical Education", "Mathematics"],
  Tuesday:   ["English",     "Mathematics",   "Social Studies",   "Break", "Science",           "Hindi",           "Lunch", "Art",               "Mathematics",        "Science"],
  Wednesday: ["Science",     "Hindi",         "Mathematics",      "Break", "Computer Science",  "English",         "Lunch", "Social Studies",    "Hindi",              "English"],
  Thursday:  ["Hindi",       "Social Studies","Science",          "Break", "Mathematics",       "Computer Science","Lunch", "English",           "Science",            "Hindi"],
  Friday:    ["Social Studies","English",     "Hindi",            "Break", "Mathematics",       "Science",         "Lunch", "Physical Education","Computer Science",   "Social Studies"],
  Saturday:  ["Mathematics", "Computer Science","Physical Education","Break","English",         "Science",         "Lunch", "-", "-", "-"],
}

const teachers: Record<string, string> = {
  Mathematics: "Mr. R. Verma",
  Science: "Mrs. S. Gupta",
  English: "Ms. P. Sharma",
  Hindi: "Mr. A. Kumar",
  "Social Studies": "Mrs. K. Singh",
  "Computer Science": "Mr. D. Joshi",
  "Physical Education": "Mr. V. Rao",
  Art: "Ms. N. Mehta",
}

const rooms: Record<string, string> = {
  Mathematics: "Room 102",
  Science: "Lab A",
  English: "Room 102",
  Hindi: "Room 102",
  "Social Studies": "Room 102",
  "Computer Science": "Comp Lab",
  "Physical Education": "Ground",
  Art: "Art Room",
}

export default function TimetablePage() {
  const currentDay = "Wednesday" // Mock current day

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">Class Timetable</h1>
            <p className="text-gray-500 mt-1">Weekly schedule for Class 10-A</p>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-bold text-gray-700 shadow-sm w-fit">
            <CalendarDays className="h-4 w-4 text-primary" />
            Term 2 · Jan–Mar 2026
          </div>
        </div>

        <Card className="shadow-sm border-gray-200">
          <CardHeader className="bg-white border-b border-gray-100 pb-4">
            <CardTitle className="text-lg flex items-center justify-between">
              Master Schedule
              <Badge variant="outline" className="font-bold bg-primary/5 text-primary border-primary/20">Class 10-A</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0 overflow-x-auto scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent">
            <table className="w-full min-w-[1000px] text-sm border-collapse">
              <thead>
                <tr>
                  <th className="w-28 border-b-2 border-r border-gray-200 py-4 px-4 text-left text-xs font-extrabold text-gray-700 uppercase tracking-wider bg-gray-50/80 sticky left-0 z-10">Day</th>
                  {periods.map((p) => {
                    const [label, time] = p.split("\n")
                    const isBreak = label === "Break" || label === "Lunch"
                    return (
                      <th key={p} className={`border-b-2 border-r border-gray-200 py-3 px-2 text-center min-w-[110px] ${isBreak ? 'bg-gray-100/50 w-16' : 'bg-gray-50/80'}`}>
                        <p className="font-extrabold text-gray-800 text-xs uppercase tracking-wider mb-1">{label}</p>
                        <p className="text-gray-500 text-[10px] font-semibold bg-white inline-block px-1.5 py-0.5 rounded border border-gray-100 shadow-sm">{time}</p>
                      </th>
                    )
                  })}
                </tr>
              </thead>
              <tbody>
                {days.map((day) => {
                  const isToday = day === currentDay;
                  return (
                  <tr key={day} className={`transition-colors ${isToday ? 'bg-primary/[0.02]' : 'hover:bg-gray-50/30'}`}>
                    <td className={`border-b border-r border-gray-100 py-4 px-4 font-bold text-xs sticky left-0 z-10 uppercase tracking-wider ${isToday ? 'text-primary bg-blue-50/80' : 'text-gray-700 bg-white'}`}>
                      {day}
                      {isToday && <span className="block text-[9px] font-bold text-primary/70 mt-1 capitalize tracking-normal">Today</span>}
                    </td>
                    {timetable[day].map((subject, idx) => {
                      const isBreak = subject === "Break" || subject === "Lunch"
                      const isEmpty = subject === "-"
                      
                      if (isBreak) {
                        return (
                          <td key={idx} className="border-b border-r border-gray-100 bg-gray-50/50 py-2 px-1 text-center align-middle">
                            <div className="writing-vertical-lr text-[10px] uppercase font-bold tracking-widest text-gray-400 mx-auto h-16">{subject}</div>
                          </td>
                        )
                      }
                      
                      if (isEmpty) {
                        return <td key={idx} className="border-b border-r border-gray-100 bg-gray-50/30"></td>
                      }
                      
                      return (
                        <td key={idx} className="border-b border-r border-gray-100 py-2 px-2 text-center">
                          <div className="flex flex-col h-full justify-between gap-1.5">
                            <span className={`inline-block rounded-md px-2 py-1.5 text-[11px] font-bold leading-tight border transition-colors cursor-default ${subjectColors[subject] || "bg-gray-100 text-gray-700 border-gray-200"}`}>
                              {subject}
                            </span>
                            <div className="flex flex-col gap-0.5 mt-1">
                              <p className="text-[10px] font-semibold text-gray-600 truncate">{teachers[subject]}</p>
                              <p className="text-[9px] font-medium text-gray-400 flex items-center justify-center gap-0.5"><MapPin className="h-2.5 w-2.5" /> {rooms[subject]}</p>
                            </div>
                          </div>
                        </td>
                      )
                    })}
                  </tr>
                )})}
              </tbody>
            </table>
          </CardContent>
        </Card>

        {/* Teacher assignments */}
        <Card className="shadow-sm border-gray-200">
          <CardHeader className="border-b border-gray-100 pb-4">
            <CardTitle className="text-lg">Faculty & Venues</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {Object.entries(teachers).map(([subject, teacher]) => (
                <div key={subject} className="flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50/50 p-3 hover:bg-white hover:shadow-sm hover:border-gray-200 transition-all cursor-default">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-lg font-bold border ${subjectColors[subject] || "bg-gray-100 border-gray-200"}`}>
                    {subject[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-gray-900 truncate">{subject}</p>
                    <p className="text-xs font-semibold text-gray-500 mt-0.5 truncate">{teacher}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5 truncate flex items-center gap-1"><MapPin className="h-3 w-3" />{rooms[subject]}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}