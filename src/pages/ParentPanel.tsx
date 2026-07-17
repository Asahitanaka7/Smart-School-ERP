import { useState } from "react"
import { DashboardLayout } from "@/components/layout/DashboardLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Wallet, Calendar, AlertCircle, ArrowRight, Download, CreditCard, ShieldCheck, CheckCircle2 } from "lucide-react"
import { toast } from "sonner"
import jsPDF from "jspdf"
import { Label } from "recharts"

export default function ParentPanel() {
  const [isPaymentOpen, setIsPaymentOpen] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentSuccess, setPaymentSuccess] = useState(false)
  
  const receiptNo = "RCP" + Math.floor(Math.random() * 90000 + 10000)

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)
    setTimeout(() => {
      setIsProcessing(false)
      setPaymentSuccess(true)
      toast.success("Payment successful! Receipt sent to email.")
    }, 2000)
  }

  const downloadReceipt = () => {
    const doc = new jsPDF()
    
    doc.setFont("helvetica", "bold")
    doc.setFontSize(16)
    doc.text("SMART SCHOOL", 105, 20, { align: "center" })
    doc.setFontSize(12)
    doc.text("FEE RECEIPT", 105, 28, { align: "center" })
    
    doc.setFont("helvetica", "normal")
    doc.setFontSize(10)
    doc.text("Receipt No: " + receiptNo, 14, 45)
    doc.text("Date: " + new Date().toLocaleDateString(), 150, 45)
    
    doc.text("Student Name: Rahul Sharma", 14, 55)
    doc.text("Class: 10-A", 14, 62)
    
    doc.line(14, 70, 196, 70)
    
    doc.setFont("helvetica", "bold")
    doc.text("Particulars", 14, 80)
    doc.text("Amount", 150, 80)
    
    doc.setFont("helvetica", "normal")
    doc.text("Term 2 Tuition Fee", 14, 95)
    doc.text("Rs. 4,500.00", 150, 95)
    
    doc.line(14, 110, 196, 110)
    
    doc.setFont("helvetica", "bold")
    doc.text("Total Paid", 14, 120)
    doc.text("Rs. 4,500.00", 150, 120)
    
    doc.setFont("helvetica", "normal")
    doc.text("Payment Mode: Online (UPI)", 14, 135)
    doc.text("Status: SUCCESS", 14, 142)
    
    doc.setFontSize(8)
    doc.text("This is a computer generated receipt and requires no signature.", 105, 200, { align: "center" })
    
    doc.save(`Fee_Receipt_${receiptNo}.pdf`)
    toast.success("Receipt downloaded")
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">Parent Portal</h1>
          <p className="text-gray-500 mt-1">Viewing information for <strong className="text-gray-900">Rahul Sharma (Class 10-A)</strong></p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Fee Card */}
          <Card className="bg-gradient-to-br from-primary to-blue-600 text-white border-transparent shadow-lg shadow-primary/20 relative overflow-hidden">
            <div className="absolute right-0 top-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
            <CardContent className="p-6 relative z-10">
              <div className="flex items-center justify-between pb-4">
                <h3 className="font-medium text-white/90">Fee Status</h3>
                <Wallet className="h-5 w-5 text-white/80" />
              </div>
              <div className="space-y-1 mb-6">
                <p className="text-sm text-white/70">Next Installment Due</p>
                <p className="text-3xl font-bold">₹4,500</p>
                <p className="text-sm font-medium text-white/90">Due: 15 Nov 2023</p>
              </div>
              
              <Dialog open={isPaymentOpen} onOpenChange={setIsPaymentOpen}>
                <DialogTrigger asChild>
                  <Button variant="secondary" className="w-full bg-white text-primary hover:bg-gray-50 border-none font-bold">
                    Pay via UPI / Card
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  {!paymentSuccess ? (
                    <>
                      <DialogHeader>
                        <DialogTitle>Complete Fee Payment</DialogTitle>
                        <DialogDescription>Pay Term 2 fees for Rahul Sharma</DialogDescription>
                      </DialogHeader>
                      <form onSubmit={handlePayment} className="space-y-5 pt-4">
                        <div className="rounded-lg bg-gray-50 p-4 border border-gray-100 mb-4 flex justify-between items-center">
                          <div>
                            <p className="text-sm text-gray-500">Amount to pay</p>
                            <p className="text-2xl font-bold text-gray-900">₹4,500</p>
                          </div>
                          <Badge variant="outline" className="bg-white border-gray-200">Term 2 Fee</Badge>
                        </div>
                        <div className="space-y-3">
                          <Label>Pay using UPI ID</Label>
                          <div className="flex gap-2">
                            <Input defaultValue="school.fees@upi" readOnly className="bg-gray-50" />
                          </div>
                        </div>
                        <Button type="submit" className="w-full h-11" disabled={isProcessing}>
                          {isProcessing ? "Processing Payment..." : "Simulate Payment"}
                        </Button>
                        <p className="text-xs text-center text-gray-500 flex items-center justify-center gap-1">
                          <ShieldCheck className="h-3 w-3" /> Secure SSL Encrypted Transaction
                        </p>
                      </form>
                    </>
                  ) : (
                    <div className="py-8 text-center space-y-4">
                      <div className="mx-auto w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                        <CheckCircle2 className="h-8 w-8 text-emerald-600" />
                      </div>
                      <h2 className="text-2xl font-bold text-gray-900">Payment Successful!</h2>
                      <p className="text-gray-500">Transaction Ref: {receiptNo}</p>
                      <div className="pt-4 flex gap-3 w-full max-w-xs mx-auto">
                        <Button variant="outline" className="flex-1" onClick={() => { setIsPaymentOpen(false); setPaymentSuccess(false) }}>Close</Button>
                        <Button className="flex-1" onClick={downloadReceipt}><Download className="mr-2 h-4 w-4"/> Receipt</Button>
                      </div>
                    </div>
                  )}
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center justify-between">
                Attendance This Week
                <Calendar className="h-5 w-5 text-gray-400" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-center py-4">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day, i) => (
                  <div key={day} className="flex flex-col items-center gap-2">
                    <span className="text-xs font-medium text-gray-500">{day}</span>
                    <div className={`h-9 w-9 rounded-full flex items-center justify-center transition-transform hover:scale-110 ${i === 2 ? 'bg-rose-100 text-rose-600 border border-rose-200' : 'bg-emerald-100 text-emerald-600 border border-emerald-200'}`}>
                      {i === 2 ? <span className="font-bold text-sm">A</span> : <span className="font-bold text-sm">P</span>}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center text-sm">
                <span className="text-gray-500 font-medium">Overall Monthly Rate</span>
                <span className="font-bold text-lg text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">92%</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center justify-between">
                Recent Notices
                <AlertCircle className="h-5 w-5 text-gray-400" />
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-2">
              <div className="border-l-4 border-primary pl-3 py-1 bg-gray-50 rounded-r-md pr-2">
                <p className="text-sm font-semibold text-gray-900 line-clamp-1">Diwali Holidays Schedule</p>
                <p className="text-xs text-gray-500 mt-0.5">School closed from 20-24 Oct</p>
              </div>
              <div className="border-l-4 border-gray-300 pl-3 py-1">
                <p className="text-sm font-semibold text-gray-900 line-clamp-1">PTM Scheduled - Class 10</p>
                <p className="text-xs text-gray-500 mt-0.5">Saturday, 28 Oct at 10 AM</p>
              </div>
              <Button variant="link" className="px-0 text-primary h-auto w-full justify-start mt-2 font-medium">
                View all notices <ArrowRight className="ml-1 h-3 w-3" />
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Pending Homework</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-xl border border-warning/30 bg-warning/5 hover:bg-warning/10 transition-colors">
                  <div>
                    <Badge variant="warning" className="mb-1.5 shadow-sm text-[10px] uppercase tracking-wider">Due Tomorrow</Badge>
                    <p className="font-semibold text-sm text-gray-900">Mathematics - Algebra Excercise</p>
                  </div>
                  <Button size="sm" variant="outline" className="bg-white border-warning/30 hover:bg-warning/10">View</Button>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl border border-gray-200 bg-gray-50 hover:bg-gray-100 transition-colors">
                  <div>
                    <Badge variant="secondary" className="mb-1.5 bg-gray-200 text-gray-700 hover:bg-gray-200 text-[10px] uppercase tracking-wider shadow-sm">Due Friday</Badge>
                    <p className="font-semibold text-sm text-gray-900">Science - Project Report</p>
                  </div>
                  <Button size="sm" variant="outline" className="bg-white">View</Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Academic Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:border-primary/50 hover:bg-primary/5 transition-all group">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-primary/10 text-primary rounded-lg group-hover:bg-primary group-hover:text-white transition-colors">
                      <Download className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-gray-900">Term 1 Report Card</p>
                      <p className="text-xs text-gray-500 font-medium">PDF • 1.2 MB</p>
                    </div>
                  </div>
                  <Button size="sm" variant="ghost" className="text-primary hover:bg-primary/10">Download</Button>
                </div>
                
                <div className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:border-primary/50 hover:bg-primary/5 transition-all group">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-gray-100 text-gray-500 rounded-lg group-hover:bg-primary group-hover:text-white transition-colors">
                      <Download className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-gray-900">Monthly Test Results - Sep</p>
                      <p className="text-xs text-gray-500 font-medium">PDF • 0.8 MB</p>
                    </div>
                  </div>
                  <Button size="sm" variant="ghost" className="text-primary hover:bg-primary/10">Download</Button>
                </div>
                
                <Button className="w-full mt-2" variant="outline" onClick={downloadReceipt}>
                  <Download className="mr-2 h-4 w-4" /> Latest Fee Receipt
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}