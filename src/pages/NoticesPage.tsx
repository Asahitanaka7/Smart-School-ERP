import { useState } from "react"
import { DashboardLayout } from "@/components/layout/DashboardLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Bell, Pin, Megaphone, AlertTriangle, Info, Plus, Search, Filter, Calendar } from "lucide-react"
import { toast } from "sonner"

const initialNotices = [
  {
    id: 1,
    title: "Mid-Term Examination Schedule Released",
    content: "The mid-term examination schedule for Classes 6–12 has been released. Exams will be held from January 15 to January 25, 2026. Students are advised to collect their hall tickets from the school office by January 12.",
    date: "Jan 6, 2026",
    category: "Exam",
    priority: "high",
    pinned: true,
    audience: "All Students",
  },
  {
    id: 2,
    title: "Annual Sports Day — Participation Form",
    content: "Annual Sports Day will be held on February 8, 2026. Students interested in participating must submit the participation form to their class teacher by January 20. Events include athletics, team sports, and cultural activities.",
    date: "Jan 5, 2026",
    category: "Event",
    priority: "medium",
    pinned: true,
    audience: "All Students",
  },
  {
    id: 3,
    title: "Fee Payment Deadline — Q3 Installment",
    content: "The last date for payment of Q3 school fees is January 15, 2026. A late fee of ₹200 per week will be charged after the due date. Parents may pay via NEFT, UPI, or the school's online payment portal.",
    date: "Jan 4, 2026",
    category: "Fees",
    priority: "high",
    pinned: false,
    audience: "Parents",
  },
  {
    id: 4,
    title: "Republic Day Celebration — Dress Code",
    content: "On January 26, 2026, all students must wear formal school uniform. Students selected for the parade and cultural programme should report to school by 7:30 AM. Parents are welcome to attend the flag hoisting ceremony.",
    date: "Jan 3, 2026",
    category: "Event",
    priority: "medium",
    pinned: false,
    audience: "All",
  },
  {
    id: 5,
    title: "Parent-Teacher Meeting — Classes 9 & 10",
    content: "Parent-Teacher Meeting for Classes 9 and 10 is scheduled for January 11, 2026 (Saturday) from 10:00 AM to 1:00 PM. Parents are requested to carry the previous term report card. Attendance is mandatory.",
    date: "Jan 2, 2026",
    category: "Meeting",
    priority: "high",
    pinned: false,
    audience: "Parents · Classes 9–10",
  },
  {
    id: 6,
    title: "Library Book Return Reminder",
    content: "All students with overdue library books must return them by January 10, 2026 to avoid a fine of ₹5 per day. New books for the second term will be issued from January 13 onwards.",
    date: "Dec 28, 2025",
    category: "General",
    priority: "low",
    pinned: false,
    audience: "All Students",
  },
]

const categoryStyles: Record<string, { color: string; bg: string; icon: React.ComponentType<{ className?: string }> }> = {
  Exam: { color: "text-blue-700", bg: "bg-blue-100", icon: Bell },
  Event: { color: "text-purple-700", bg: "bg-purple-100", icon: Megaphone },
  Fees: { color: "text-amber-700", bg: "bg-amber-100", icon: AlertTriangle },
  Meeting: { color: "text-emerald-700", bg: "bg-emerald-100", icon: Info },
  General: { color: "text-gray-600", bg: "bg-gray-100", icon: Info },
}

const priorityBadge: Record<string, string> = {
  high: "bg-rose-100 text-rose-700 border-rose-200",
  medium: "bg-amber-100 text-amber-700 border-amber-200",
  low: "bg-gray-100 text-gray-500 border-gray-200",
}

const filterTabs = ["All", "Exam", "Event", "Fees", "Meeting", "General"]

export default function NoticesPage() {
  const [notices, setNotices] = useState(initialNotices)
  const [search, setSearch] = useState("")
  const [activeTab, setActiveTab] = useState("All")
  const [isPostOpen, setIsPostOpen] = useState(false)

  // Form State
  const [title, setTitle] = useState("")
  const [category, setCategory] = useState("General")
  const [priority, setPriority] = useState("medium")
  const [desc, setDesc] = useState("")

  const filteredNotices = notices.filter(n => {
    const matchesSearch = n.title.toLowerCase().includes(search.toLowerCase()) || n.content.toLowerCase().includes(search.toLowerCase())
    const matchesTab = activeTab === "All" || n.category === activeTab
    return matchesSearch && matchesTab
  })

  const pinned = filteredNotices.filter((n) => n.pinned)
  const rest = filteredNotices.filter((n) => !n.pinned)

  const handlePostNotice = (e: React.FormEvent) => {
    e.preventDefault()
    
    const newNotice = {
      id: Date.now(),
      title,
      content: desc,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      category,
      priority,
      pinned: priority === 'high', // auto pin high priority
      audience: "All", // Simplified for demo
    }

    setNotices([newNotice, ...notices])
    toast.success("Notice posted successfully to the board")
    setIsPostOpen(false)
    
    // Reset
    setTitle("")
    setCategory("General")
    setPriority("medium")
    setDesc("")
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">Notice Board</h1>
            <p className="text-gray-500 mt-1">Official circulars, announcements, and reminders.</p>
          </div>
          
          <Dialog open={isPostOpen} onOpenChange={setIsPostOpen}>
            <DialogTrigger asChild>
              <Button className="shadow-sm font-bold">
                <Plus className="mr-2 h-4 w-4" /> Post Notice
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-xl">
              <DialogHeader>
                <DialogTitle>Post New Notice</DialogTitle>
                <DialogDescription>Create a new announcement for students, parents, or staff.</DialogDescription>
              </DialogHeader>
              <form onSubmit={handlePostNotice} className="space-y-5 pt-4">
                <div className="space-y-2">
                  <Label>Notice Title</Label>
                  <Input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Winter Vacation Dates" required />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Category</Label>
                    <Select value={category} onValueChange={setCategory}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="General">General</SelectItem>
                        <SelectItem value="Exam">Examination</SelectItem>
                        <SelectItem value="Event">Event / Holiday</SelectItem>
                        <SelectItem value="Fees">Fees</SelectItem>
                        <SelectItem value="Meeting">Meeting</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Priority</Label>
                    <RadioGroup value={priority} onValueChange={setPriority} className="flex gap-4 mt-2">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="high" id="r1" />
                        <Label htmlFor="r1" className="text-rose-600 font-bold">High</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="medium" id="r2" />
                        <Label htmlFor="r2">Normal</Label>
                      </div>
                    </RadioGroup>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label>Target Audience</Label>
                  <div className="flex gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="c1" defaultChecked />
                      <Label htmlFor="c1" className="font-normal">Students</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="c2" defaultChecked />
                      <Label htmlFor="c2" className="font-normal">Parents</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="c3" />
                      <Label htmlFor="c3" className="font-normal">Teachers</Label>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea 
                    value={desc} 
                    onChange={e => setDesc(e.target.value)} 
                    placeholder="Write the full notice content here..." 
                    className="min-h-[120px]" 
                    required 
                  />
                </div>
                
                <Button type="submit" className="w-full">Publish Notice</Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between bg-white p-2 rounded-xl shadow-sm border border-gray-100">
          <div className="flex gap-1 overflow-x-auto w-full lg:w-auto scrollbar-none pb-2 lg:pb-0">
            {filterTabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-colors ${
                  activeTab === tab 
                    ? 'bg-gray-100 text-gray-900' 
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search notices..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="h-10 w-full rounded-lg border border-gray-200 bg-gray-50 pl-9 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all focus:bg-white"
            />
          </div>
        </div>

        {/* Content */}
        <div className="space-y-8 animate-in fade-in duration-500">
          {/* Pinned */}
          {pinned.length > 0 && (
            <div>
              <div className="mb-4 flex items-center gap-2 text-sm font-bold text-gray-500 uppercase tracking-wider pl-1">
                <Pin className="h-4 w-4 text-primary fill-primary/20" />
                Pinned Important
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {pinned.map((notice) => {
                  const cat = categoryStyles[notice.category] || categoryStyles.General
                  const CatIcon = cat.icon
                  return (
                    <Card key={notice.id} className="border-l-4 border-l-primary shadow-md hover:shadow-lg transition-shadow">
                      <CardContent className="p-5 flex flex-col h-full">
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <div className="flex items-center gap-2 flex-wrap">
                            <Badge variant="outline" className={`font-bold border-0 ${cat.bg} ${cat.color}`}>{notice.category}</Badge>
                            {notice.priority === "high" && <Badge variant="outline" className={priorityBadge.high}>Urgent</Badge>}
                          </div>
                          <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${cat.bg} ${cat.color}`}>
                            <CatIcon className="h-4 w-4" />
                          </div>
                        </div>
                        <h3 className="font-bold text-gray-900 text-lg leading-tight mb-2">{notice.title}</h3>
                        <p className="text-sm text-gray-600 leading-relaxed mb-4 flex-1">{notice.content}</p>
                        <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between text-xs font-semibold text-gray-400">
                          <div className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> {notice.date}</div>
                          <div className="flex items-center gap-1.5"><Info className="h-3.5 w-3.5" /> {notice.audience}</div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>
          )}

          {/* All notices */}
          {rest.length > 0 && (
            <div>
              <div className="mb-4 text-sm font-bold text-gray-500 uppercase tracking-wider pl-1">Recent Notices</div>
              <div className="space-y-4">
                {rest.map((notice) => {
                  const cat = categoryStyles[notice.category] || categoryStyles.General
                  const CatIcon = cat.icon
                  return (
                    <Card key={notice.id} className="shadow-sm border-gray-200 hover:border-gray-300 transition-colors">
                      <CardContent className="p-5">
                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                          <div className={`hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${cat.bg} ${cat.color}`}>
                            <CatIcon className="h-6 w-6" />
                          </div>
                          <div className="flex-1">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                              <h3 className="font-bold text-gray-900 text-base">{notice.title}</h3>
                              <div className="flex items-center gap-2">
                                <Badge variant="outline" className={`font-bold border-0 ${cat.bg} ${cat.color}`}>{notice.category}</Badge>
                                {notice.priority === "high" && <Badge variant="outline" className={priorityBadge.high}>Urgent</Badge>}
                              </div>
                            </div>
                            <p className="text-sm text-gray-600 leading-relaxed mb-3">{notice.content}</p>
                            <div className="flex items-center gap-4 text-xs font-semibold text-gray-400">
                              <div className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> {notice.date}</div>
                              <span>•</span>
                              <div className="flex items-center gap-1.5"><Info className="h-3.5 w-3.5" /> {notice.audience}</div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>
          )}

          {filteredNotices.length === 0 && (
            <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 border-dashed">
              <div className="mx-auto w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                <Search className="h-6 w-6 text-gray-400" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">No notices found</h3>
              <p className="text-gray-500 mt-1">Try adjusting your search or category filter.</p>
              <Button variant="outline" className="mt-4" onClick={() => {setSearch(""); setActiveTab("All")}}>Clear Filters</Button>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}