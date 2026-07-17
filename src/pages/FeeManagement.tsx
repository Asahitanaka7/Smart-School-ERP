import { useState } from "react"
import { DashboardLayout } from "@/components/layout/DashboardLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Download, Search, Filter, Wallet, FileText, ChevronLeft, ChevronRight } from "lucide-react"
import { toast } from "sonner"
import jsPDF from "jspdf"
import autoTable from 'jspdf-autotable'

const allStudents = [
  { id: 1, name: "Rahul Sharma", class: "10-A", type: "Term 1 Fee", amt: 12000, status: "Paid", color: "success" },
  { id: 2, name: "Priya Singh", class: "9-B", type: "Term 1 Fee", amt: 12000, status: "Paid", color: "success" },
  { id: 3, name: "Arjun Verma", class: "10-A", type: "Term 1 Fee", amt: 12000, status: "Pending", color: "destructive" },
  { id: 4, name: "Neha Gupta", class: "8-C", type: "Transport Fee", amt: 3500, status: "Paid", color: "success" },
  { id: 5, name: "Rohan Patel", class: "10-B", type: "Term 1 Fee", amt: 12000, status: "Partial", color: "warning", paidAmt: 6000 },
  { id: 6, name: "Aisha Khan", class: "7-A", type: "Annual Fee", amt: 25000, status: "Pending", color: "destructive" },
  { id: 7, name: "Vikram Reddy", class: "12-Sci", type: "Lab Fee", amt: 5000, status: "Paid", color: "success" },
  { id: 8, name: "Sara Ali", class: "9-A", type: "Term 1 Fee", amt: 12000, status: "Pending", color: "destructive" },
  { id: 9, name: "Karan Johar", class: "11-Com", type: "Term 1 Fee", amt: 15000, status: "Paid", color: "success" },
  { id: 10, name: "Meera Nair", class: "8-B", type: "Transport Fee", amt: 3500, status: "Partial", color: "warning", paidAmt: 1500 },
  { id: 11, name: "Dev Patel", class: "6-A", type: "Term 1 Fee", amt: 10000, status: "Pending", color: "destructive" },
  { id: 12, name: "Simran Kaur", class: "10-C", type: "Term 1 Fee", amt: 12000, status: "Paid", color: "success" },
]

export default function FeeManagement() {
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("All")
  const [page, setPage] = useState(1)
  const rowsPerPage = 5

  // Modal State
  const [isCollectOpen, setIsCollectOpen] = useState(false)
  const [selectedStudent, setSelectedStudent] = useState<typeof allStudents[0] | null>(null)
  const [payAmount, setPayAmount] = useState("")

  // Filtering
  const filteredData = allStudents.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase())
    const matchesFilter = filter === "All" || s.status === filter
    return matchesSearch && matchesFilter
  })

  // Pagination
  const totalPages = Math.ceil(filteredData.length / rowsPerPage)
  const paginatedData = filteredData.slice((page - 1) * rowsPerPage, page * rowsPerPage)

  const handleCollectClick = (student: typeof allStudents[0]) => {
    setSelectedStudent(student)
    const due = student.status === "Partial" ? student.amt - (student.paidAmt || 0) : student.amt
    setPayAmount(due.toString())
    setIsCollectOpen(true)
  }

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success(`Fee collected successfully for ${selectedStudent?.name}`)
    setIsCollectOpen(false)
    // In a real app, update state here
  }

  const generateReceipt = (student: typeof allStudents[0]) => {
    const doc = new jsPDF()
    const receiptNo = "RCP" + Math.floor(Math.random() * 90000 + 10000)
    
    doc.setFont("helvetica", "bold")
    doc.setFontSize(16)
    doc.text("SMART SCHOOL", 105, 20, { align: "center" })
    doc.setFontSize(12)
    doc.text("FEE RECEIPT", 105, 28, { align: "center" })
    
    doc.setFont("helvetica", "normal")
    doc.setFontSize(10)
    doc.text("Receipt No: " + receiptNo, 14, 45)
    doc.text("Date: " + new Date().toLocaleDateString(), 150, 45)
    doc.text(`Student Name: ${student.name}`, 14, 55)
    doc.text(`Class: ${student.class}`, 14, 62)
    
    doc.line(14, 70, 196, 70)
    doc.setFont("helvetica", "bold")
    doc.text("Particulars", 14, 80)
    doc.text("Amount", 150, 80)
    
    doc.setFont("helvetica", "normal")
    doc.text(student.type, 14, 95)
    doc.text(`Rs. ${student.amt}.00`, 150, 95)
    
    doc.line(14, 110, 196, 110)
    doc.setFont("helvetica", "bold")
    doc.text("Total Paid", 14, 120)
    doc.text(`Rs. ${student.amt}.00`, 150, 120)
    
    doc.save(`Receipt_${student.name.replace(" ", "_")}.pdf`)
    toast.success(`Receipt generated for ${student.name}`)
  }

  const generateDuesReport = () => {
    const doc = new jsPDF()
    const pendingStudents = allStudents.filter(s => s.status === "Pending" || s.status === "Partial")
    
    doc.setFont("helvetica", "bold")
    doc.setFontSize(14)
    doc.text("SMART SCHOOL - OUTSTANDING DUES REPORT", 14, 20)
    
    doc.setFont("helvetica", "normal")
    doc.setFontSize(10)
    doc.text("Generated on: " + new Date().toLocaleDateString(), 14, 30)
    
    const tableData = pendingStudents.map(s => {
      const due = s.status === "Partial" ? s.amt - (s.paidAmt || 0) : s.amt
      return [s.name, s.class, s.type, `Rs. ${due}`]
    })
    
    autoTable(doc, {
      startY: 40,
      head: [['Student Name', 'Class', 'Fee Type', 'Due Amount']],
      body: tableData,
      theme: 'striped',
      headStyles: { fillColor: [33, 102, 237] }
    })
    
    doc.save("Pending_Dues_Report.pdf")
    toast.success("Dues report downloaded successfully")
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">Fee Management</h1>
            <p className="text-gray-500 mt-1">Track collections, pending dues, and generate receipts.</p>
          </div>
          <div className="flex gap-2">
            <Button onClick={generateDuesReport} className="shadow-sm">
              <FileText className="mr-2 h-4 w-4" /> Generate Dues Report
            </Button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="border-t-4 border-t-blue-500 shadow-sm">
            <CardContent className="p-6">
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Total Expected (Term 1)</p>
              <h2 className="text-3xl font-extrabold text-gray-900 mb-2">₹12,50,000</h2>
            </CardContent>
          </Card>
          <Card className="border-t-4 border-t-emerald-500 shadow-sm">
            <CardContent className="p-6">
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Collected So Far</p>
              <h2 className="text-3xl font-extrabold text-emerald-600 mb-2">₹9,80,000</h2>
              <div className="w-full bg-gray-100 rounded-full h-1.5 mt-2">
                <div className="bg-emerald-500 h-1.5 rounded-full w-[78%]"></div>
              </div>
              <p className="text-xs text-gray-500 font-medium mt-2">78% Collection Rate</p>
            </CardContent>
          </Card>
          <Card className="border-rose-200 bg-rose-50/50 border-t-4 border-t-rose-500 shadow-sm">
            <CardContent className="p-6">
              <p className="text-sm font-semibold text-rose-700/70 uppercase tracking-wider mb-2">Pending Dues</p>
              <h2 className="text-3xl font-extrabold text-rose-600 mb-2">₹2,70,000</h2>
              <p 
                className="text-xs text-rose-600 font-bold cursor-pointer hover:underline inline-flex items-center"
                onClick={() => toast.success("SMS Reminders sent to 45 parents")}
              >
                Send Reminders to 45 Parents &rarr;
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="shadow-sm border-gray-200">
          <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gray-100 pb-4">
            <CardTitle>Transactions & Dues</CardTitle>
            
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
              <div className="flex bg-gray-100 p-1 rounded-lg w-full sm:w-auto">
                {["All", "Paid", "Pending", "Partial"].map(f => (
                  <button
                    key={f}
                    onClick={() => { setFilter(f); setPage(1) }}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all flex-1 sm:flex-none ${filter === f ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                  >
                    {f}
                  </button>
                ))}
              </div>
              
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search student..."
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setPage(1) }}
                  className="h-9 w-full rounded-lg border border-gray-200 bg-white pl-9 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-gray-50">
                  <TableRow>
                    <TableHead className="font-semibold px-6 py-3">Student Name</TableHead>
                    <TableHead className="font-semibold py-3">Class</TableHead>
                    <TableHead className="font-semibold py-3">Fee Type</TableHead>
                    <TableHead className="font-semibold py-3">Amount</TableHead>
                    <TableHead className="font-semibold py-3">Status</TableHead>
                    <TableHead className="text-right font-semibold px-6 py-3">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedData.length > 0 ? (
                    paginatedData.map((row) => (
                      <TableRow key={row.id} className="hover:bg-gray-50/50">
                        <TableCell className="font-semibold text-gray-900 px-6">{row.name}</TableCell>
                        <TableCell className="text-gray-600">{row.class}</TableCell>
                        <TableCell className="text-gray-600">{row.type}</TableCell>
                        <TableCell className="font-bold text-gray-900">
                          ₹{row.amt.toLocaleString()}
                          {row.status === "Partial" && <span className="block text-[10px] text-gray-500 font-normal mt-0.5">Due: ₹{(row.amt - (row.paidAmt || 0)).toLocaleString()}</span>}
                        </TableCell>
                        <TableCell>
                          <Badge variant={row.color as any} className="font-semibold shadow-sm">{row.status}</Badge>
                        </TableCell>
                        <TableCell className="text-right px-6">
                          {row.status === "Paid" ? (
                            <Button variant="outline" size="sm" className="h-8 border-gray-200 hover:bg-gray-50 text-gray-700" onClick={() => generateReceipt(row)}>
                              <Download className="mr-1.5 h-3.5 w-3.5" /> Receipt
                            </Button>
                          ) : (
                            <Button size="sm" className="h-8 shadow-sm" onClick={() => handleCollectClick(row)}>
                              <Wallet className="mr-1.5 h-3.5 w-3.5" /> Collect
                            </Button>
                          )}
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                        No students found matching your search or filter.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
            
            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between px-6 py-3 border-t border-gray-100 bg-gray-50/50">
                <p className="text-xs font-medium text-gray-500">
                  Showing {(page - 1) * rowsPerPage + 1} to {Math.min(page * rowsPerPage, filteredData.length)} of {filteredData.length} entries
                </p>
                <div className="flex items-center gap-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="h-8 w-8 p-0" 
                    disabled={page === 1}
                    onClick={() => setPage(p => p - 1)}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <span className="text-sm font-semibold text-gray-700 min-w-[2rem] text-center">{page}</span>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="h-8 w-8 p-0" 
                    disabled={page === totalPages}
                    onClick={() => setPage(p => p + 1)}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Collect Modal */}
        <Dialog open={isCollectOpen} onOpenChange={setIsCollectOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Collect Fee</DialogTitle>
              <DialogDescription>Process fee payment for the selected student.</DialogDescription>
            </DialogHeader>
            {selectedStudent && (
              <form onSubmit={handlePaymentSubmit} className="space-y-5 pt-4">
                <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg border border-gray-100">
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Student</p>
                    <p className="text-sm font-bold text-gray-900">{selectedStudent.name}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Class</p>
                    <p className="text-sm font-bold text-gray-900">{selectedStudent.class}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-xs text-gray-500 font-medium">Fee Type</p>
                    <p className="text-sm font-bold text-gray-900">{selectedStudent.type}</p>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label>Payment Mode</Label>
                  <Select defaultValue="upi">
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="upi">UPI / Online</SelectItem>
                      <SelectItem value="cash">Cash</SelectItem>
                      <SelectItem value="card">Credit/Debit Card</SelectItem>
                      <SelectItem value="cheque">Cheque</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label>Amount Received (₹)</Label>
                  <Input 
                    type="number" 
                    value={payAmount} 
                    onChange={e => setPayAmount(e.target.value)}
                    required
                    className="font-bold text-lg h-12"
                  />
                </div>
                
                <Button type="submit" className="w-full h-11">Record Payment</Button>
              </form>
            )}
          </DialogContent>
        </Dialog>

      </div>
    </DashboardLayout>
  )
}