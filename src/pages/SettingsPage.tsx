import { useState } from "react"
import { DashboardLayout } from "@/components/layout/DashboardLayout"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { School, Bell, Shield, Users, Smartphone, Save, Key, UserCheck, MessageSquare, Plus, Edit2, Trash2 } from "lucide-react"
import { toast } from "sonner"

const navItems = [
  { id: "profile", label: "School Profile", icon: School },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security & Access", icon: Shield },
  { id: "sms", label: "SMS & WhatsApp", icon: Smartphone },
]

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState("profile")

  // Notification Toggles State
  const [notifs, setNotifs] = useState({
    smsAttendance: true,
    waFees: true,
    emailCirculars: false,
    lowAttendance: true,
    feeReminders: true
  })

  // SMS Settings State
  const [smsSettings, setSmsSettings] = useState({
    provider: "msg91",
    senderId: "SMARTS",
    apiKey: "••••••••••••••••"
  })

  const handleSave = () => {
    toast.success("Settings saved successfully")
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">Settings</h1>
            <p className="text-gray-500 mt-1">Manage school information, preferences, and configurations.</p>
          </div>
          <Button onClick={handleSave} className="shadow-sm font-bold h-10">
            <Save className="mr-2 h-4 w-4" /> Save Changes
          </Button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Nav (Sticky on desktop) */}
          <div className="lg:w-64 shrink-0">
            <div className="sticky top-20 flex flex-col gap-1 bg-white p-2 rounded-xl border border-gray-100 shadow-sm">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-bold text-left transition-all ${
                    activeSection === item.id
                      ? "bg-primary/10 text-primary"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right Content Area */}
          <div className="flex-1 space-y-6 max-w-4xl">
            
            {/* School Profile */}
            {activeSection === "profile" && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                <Card className="shadow-sm border-gray-200">
                  <CardHeader className="border-b border-gray-100 bg-gray-50/50 pb-4">
                    <CardTitle className="text-lg flex items-center gap-2"><School className="h-5 w-5 text-primary"/> Basic Information</CardTitle>
                    <CardDescription>Update your school's official details used in reports and receipts.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-5 pt-6">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">School Name</label>
                        <Input defaultValue="Delhi Public Smart School" className="bg-gray-50 focus:bg-white transition-colors" />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">UDISE Code</label>
                        <Input defaultValue="09040512345" className="bg-gray-50 focus:bg-white transition-colors" />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Affiliation Board</label>
                        <Input defaultValue="CBSE" className="bg-gray-50 focus:bg-white transition-colors" />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Affiliation No.</label>
                        <Input defaultValue="2730456" className="bg-gray-50 focus:bg-white transition-colors" />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Principal Name</label>
                        <Input defaultValue="Dr. Ramesh Kumar" className="bg-gray-50 focus:bg-white transition-colors" />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Established Year</label>
                        <Input defaultValue="1998" className="bg-gray-50 focus:bg-white transition-colors" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-sm border-gray-200">
                  <CardHeader className="border-b border-gray-100 bg-gray-50/50 pb-4">
                    <CardTitle className="text-lg">Contact Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-5 pt-6">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">School Address</label>
                      <Input defaultValue="Sector 15, Dwarka, New Delhi – 110075" className="bg-gray-50 focus:bg-white transition-colors" />
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Contact Phone</label>
                        <Input defaultValue="+91 11 2589 7654" className="bg-gray-50 focus:bg-white transition-colors" />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Email Address</label>
                        <Input defaultValue="admin@dpssmartschool.edu.in" className="bg-gray-50 focus:bg-white transition-colors" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Notifications */}
            {activeSection === "notifications" && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                <Card className="shadow-sm border-gray-200">
                  <CardHeader className="border-b border-gray-100 bg-gray-50/50 pb-4">
                    <CardTitle className="text-lg flex items-center gap-2"><Bell className="h-5 w-5 text-primary"/> Automated Alerts</CardTitle>
                    <CardDescription>Configure which automated messages are sent to parents and staff.</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-6 p-0">
                    <div className="divide-y divide-gray-100">
                      <div className="flex items-center justify-between p-6">
                        <div>
                          <p className="font-bold text-gray-900">SMS Alerts for Attendance</p>
                          <p className="text-sm text-gray-500">Send SMS to parents immediately when child is marked absent</p>
                        </div>
                        <Switch checked={notifs.smsAttendance} onCheckedChange={(c) => setNotifs({...notifs, smsAttendance: c})} />
                      </div>
                      <div className="flex items-center justify-between p-6">
                        <div>
                          <p className="font-bold text-gray-900">WhatsApp Fee Reminders</p>
                          <p className="text-sm text-gray-500">Send payment links via WhatsApp 7 days before due date</p>
                        </div>
                        <Switch checked={notifs.waFees} onCheckedChange={(c) => setNotifs({...notifs, waFees: c})} />
                      </div>
                      <div className="flex items-center justify-between p-6">
                        <div>
                          <p className="font-bold text-gray-900">Email Circulars</p>
                          <p className="text-sm text-gray-500">Automatically email all general notices to parents</p>
                        </div>
                        <Switch checked={notifs.emailCirculars} onCheckedChange={(c) => setNotifs({...notifs, emailCirculars: c})} />
                      </div>
                      <div className="flex items-center justify-between p-6">
                        <div>
                          <p className="font-bold text-gray-900 text-rose-600">Low Attendance Warning</p>
                          <p className="text-sm text-gray-500">Alert parents when monthly attendance falls below 75%</p>
                        </div>
                        <Switch checked={notifs.lowAttendance} onCheckedChange={(c) => setNotifs({...notifs, lowAttendance: c})} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Security & Access */}
            {activeSection === "security" && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                <Card className="shadow-sm border-gray-200">
                  <CardHeader className="flex flex-row items-center justify-between border-b border-gray-100 bg-gray-50/50 pb-4">
                    <div>
                      <CardTitle className="text-lg flex items-center gap-2"><Shield className="h-5 w-5 text-primary"/> Admin Users</CardTitle>
                      <CardDescription className="mt-1">Manage who has access to the admin dashboard.</CardDescription>
                    </div>
                    <Button size="sm" variant="outline" className="bg-white"><Plus className="mr-2 h-4 w-4"/> Add User</Button>
                  </CardHeader>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader className="bg-gray-50/50">
                        <TableRow>
                          <TableHead className="font-bold">User Name</TableHead>
                          <TableHead className="font-bold">Role</TableHead>
                          <TableHead className="font-bold">Last Login</TableHead>
                          <TableHead className="text-right font-bold">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell className="font-bold text-gray-900">Dr. Ramesh Kumar</TableCell>
                          <TableCell><Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100 border-0 font-bold">Super Admin</Badge></TableCell>
                          <TableCell className="text-gray-500">Today, 09:41 AM</TableCell>
                          <TableCell className="text-right space-x-2">
                            <Button size="icon" variant="ghost" className="h-8 w-8 text-gray-500"><Key className="h-4 w-4"/></Button>
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-bold text-gray-900">Sunita Verma</TableCell>
                          <TableCell><Badge variant="secondary" className="border-0 font-bold bg-blue-100 text-blue-700">Accountant</Badge></TableCell>
                          <TableCell className="text-gray-500">Yesterday</TableCell>
                          <TableCell className="text-right space-x-2">
                            <Button size="icon" variant="ghost" className="h-8 w-8 text-gray-500 hover:text-primary"><Edit2 className="h-4 w-4"/></Button>
                            <Button size="icon" variant="ghost" className="h-8 w-8 text-gray-500 hover:text-rose-600"><Trash2 className="h-4 w-4"/></Button>
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-bold text-gray-900">Vikas Gupta</TableCell>
                          <TableCell><Badge variant="secondary" className="border-0 font-bold bg-amber-100 text-amber-700">Clerk</Badge></TableCell>
                          <TableCell className="text-gray-500">3 days ago</TableCell>
                          <TableCell className="text-right space-x-2">
                            <Button size="icon" variant="ghost" className="h-8 w-8 text-gray-500 hover:text-primary"><Edit2 className="h-4 w-4"/></Button>
                            <Button size="icon" variant="ghost" className="h-8 w-8 text-gray-500 hover:text-rose-600"><Trash2 className="h-4 w-4"/></Button>
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>

                <div className="flex items-center gap-3 rounded-xl bg-emerald-50 border border-emerald-100 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100">
                    <UserCheck className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-sm text-emerald-800 font-bold">Two-Factor Authentication is active</p>
                    <p className="text-xs text-emerald-600 mt-0.5 font-medium">All admin accounts require OTP to login.</p>
                  </div>
                </div>
              </div>
            )}

            {/* SMS & WhatsApp */}
            {activeSection === "sms" && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Card className="shadow-sm border-gray-200 border-t-4 border-t-primary">
                    <CardContent className="pt-6">
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">SMS Credits Remaining</p>
                      <h2 className="text-4xl font-extrabold text-gray-900">14,250</h2>
                      <Button variant="link" className="px-0 text-primary font-bold mt-2">Buy More Credits &rarr;</Button>
                    </CardContent>
                  </Card>
                  <Card className="shadow-sm border-gray-200 border-t-4 border-t-emerald-500 bg-emerald-50/30">
                    <CardContent className="pt-6">
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">WhatsApp API Status</p>
                      <div className="flex items-center gap-2">
                        <div className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse"></div>
                        <h2 className="text-2xl font-extrabold text-emerald-700">Connected</h2>
                      </div>
                      <p className="text-sm text-emerald-600 font-medium mt-2">Business Account Active</p>
                    </CardContent>
                  </Card>
                </div>

                <Card className="shadow-sm border-gray-200">
                  <CardHeader className="border-b border-gray-100 bg-gray-50/50 pb-4">
                    <CardTitle className="text-lg flex items-center gap-2"><MessageSquare className="h-5 w-5 text-primary"/> Gateway Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-5 pt-6">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">SMS Provider</label>
                      <Input value={smsSettings.provider} onChange={e => setSmsSettings({...smsSettings, provider: e.target.value})} className="bg-gray-50 focus:bg-white font-medium" />
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Sender ID (6 Chars)</label>
                        <Input value={smsSettings.senderId} onChange={e => setSmsSettings({...smsSettings, senderId: e.target.value})} className="bg-gray-50 focus:bg-white font-bold" maxLength={6} />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">API Key</label>
                        <Input type="password" value={smsSettings.apiKey} onChange={e => setSmsSettings({...smsSettings, apiKey: e.target.value})} className="bg-gray-50 focus:bg-white" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}