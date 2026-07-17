import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Link } from "wouter"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"
import {
  GraduationCap,
  FileText,
  MessageSquare,
  QrCode,
  Wallet,
  Bus,
  BookOpen,
  CreditCard,
  ChevronRight,
  Star,
  CheckCircle2,
  PhoneCall,
  Zap,
  Laptop,
  Shield,
  Menu,
  X,
  Users,
  ChevronDown,
  MapPin,
  Mail,
  Instagram,
  Twitter,
  Linkedin,
  ArrowRight,
  Award,
  Clock,
  Globe,
} from "lucide-react"

// ─── Constants ────────────────────────────────────────────────
const PHONE = "9311723941"
const PHONE_DISPLAY = "+91 93117 23941"
const WA_BASE = `https://wa.me/91${PHONE}`

function waLink(msg: string) {
  return `${WA_BASE}?text=${encodeURIComponent(msg)}`
}

const features = [
  { name: "Online Admission", icon: GraduationCap, desc: "100% digital enrollment with document uploads, digital signatures, and instant confirmation." },
  { name: "QR Attendance", icon: QrCode, desc: "Biometric & QR-based attendance for students and staff — real-time WhatsApp alerts to parents." },
  { name: "Exam & Report Cards", icon: FileText, desc: "Automated grading, custom report cards, performance analytics, and parent sharing in one tap." },
  { name: "SMS & WhatsApp", icon: MessageSquare, desc: "Automated alerts to parents for attendance, fees, exams — in English or Hindi." },
  { name: "Online Fee Payment", icon: Wallet, desc: "Collect fees via UPI, Credit Cards, Net Banking with automated receipts and reminders." },
  { name: "Transport Tracking", icon: Bus, desc: "Live GPS tracking for school buses with ETA alerts and parent notifications." },
  { name: "Library Management", icon: BookOpen, desc: "Digital cataloguing, barcode-based issue/return, and automated fine calculations." },
  { name: "ID Card Generator", icon: CreditCard, desc: "Bulk-generate and print professional ID cards with photos and barcodes in seconds." },
]

const stats = [
  { value: "1,200+", label: "Schools Across India" },
  { value: "4.9★", label: "Google Rating" },
  { value: "5M+", label: "Messages Sent" },
  { value: "48hr", label: "Go-Live Time" },
]

const logos = [
  { name: "Delhi Public Academy", city: "Delhi" },
  { name: "Heritage Academy", city: "Mumbai" },
  { name: "St. Mary's CBSE School", city: "Bangalore" },
  { name: "Modern Public School", city: "Lucknow" },
  { name: "Pioneer Academy", city: "Hyderabad" },
  { name: "The Orchid School", city: "Pune" },
  { name: "Springdale School", city: "Jaipur" },
  { name: "DPS International", city: "Chandigarh" },
]

const faqs = [
  {
    q: "How long does it take to get started?",
    a: "Most schools are fully live within 48 hours. We import all your existing data from Excel sheets and provide 1-hour staff training. No technical expertise required from your side.",
  },
  {
    q: "Can parents pay fees online?",
    a: "Yes! Parents can pay via UPI (Google Pay, PhonePe, Paytm), Credit/Debit cards, or Net Banking — from anywhere in India. They receive an instant digital receipt, and the admin dashboard updates in real-time.",
  },
  {
    q: "Is my school's data secure?",
    a: "All data is encrypted at rest and in transit using AES-256 encryption. We are ISO 27001 compliant and host on Indian data centers (AWS Mumbai) for full DPDP Act compliance.",
  },
  {
    q: "Does it work on Android phones?",
    a: "Absolutely. Smart School is fully optimised for Android smartphones and tablets. Parents, teachers, and admin staff all use it daily on their phones — no app download needed.",
  },
  {
    q: "Do you serve schools outside Delhi NCR?",
    a: "Yes, we serve 1,200+ schools across all states of India — from Jammu to Kerala, Gujarat to Assam. Our team provides remote onboarding and WhatsApp support in Hindi and English.",
  },
  {
    q: "Can I migrate from my current software?",
    a: "Yes. Our team handles the complete migration from any legacy software — Fedena, SchoolERP, or custom systems. We import all historical student, fee, and exam data with zero data loss.",
  },
]

const testimonials = [
  {
    name: "Mrs. Sunita Verma",
    role: "Principal",
    school: "Delhi Public Academy, Delhi",
    avatar: "https://i.pravatar.cc/80?u=sunita",
    text: "We switched from a legacy desktop software to Smart School. The transition was flawless. Fee collection is up 40% because parents love the UPI integration.",
  },
  {
    name: "Dr. R.K. Sharma",
    role: "Director",
    school: "Heritage Academy, Mumbai",
    avatar: "https://i.pravatar.cc/80?u=rksharma",
    text: "The UI is incredibly intuitive. Our teachers didn't even need a training session. Automated report card generation saves us weeks of manual work every term.",
  },
  {
    name: "Mr. Ankur Jain",
    role: "Chairman",
    school: "Modern Public School, Lucknow",
    avatar: "https://i.pravatar.cc/80?u=ankurjain",
    text: "The best investment we've made this year. WhatsApp automation for attendance has completely transformed how we communicate with 2,000+ parents daily.",
  },
  {
    name: "Dr. Meera Iyer",
    role: "Principal",
    school: "St. Mary's CBSE School, Bangalore",
    avatar: "https://i.pravatar.cc/80?u=meeraiyer",
    text: "Smart School's transport module gives our parents real peace of mind. Live GPS bus tracking built right into the parent dashboard is a genuine game changer.",
  },
  {
    name: "Mr. Vikas Gupta",
    role: "Administrator",
    school: "Pioneer Academy, Hyderabad",
    avatar: "https://i.pravatar.cc/80?u=vikasgupta",
    text: "Their support team is unmatched. Any issue, any query — just one WhatsApp message away. They truly understand how Indian schools operate.",
  },
  {
    name: "Mrs. Priya Nair",
    role: "Principal",
    school: "The Orchid School, Pune",
    avatar: "https://i.pravatar.cc/80?u=priyanair",
    text: "Migrated 1,800 student records in under 48 hours with zero errors. I expected chaos, but it was the smoothest software rollout we've ever had.",
  },
]

// ─── Component ────────────────────────────────────────────────
export default function LandingPage() {
  const [phone, setPhone] = useState("")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const handleDemoRequest = (e: React.FormEvent) => {
    e.preventDefault()
    if (!phone || phone.replace(/\D/g, "").length < 10) {
      toast.error("Please enter a valid 10-digit mobile number")
      return
    }
    const msg = `Hi! I'm interested in Smart School ERP for my school. My WhatsApp number is ${phone}. Please contact me for a demo.`
    window.open(waLink(msg), "_blank")
    toast.success("Opening WhatsApp... our team will respond within 2 hours!")
    setPhone("")
  }

  const openWhatsApp = (planName?: string) => {
    const msg = planName
      ? `Hi! I'm interested in the Smart School ERP ${planName} plan. Please share more details.`
      : `Hi! I'd like to book a free demo of Smart School ERP for my school.`
    window.open(waLink(msg), "_blank")
  }

  const navLinks = [
    { label: "Features", href: "#features" },
    { label: "How it Works", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
  ]

  return (
    <div className="min-h-screen bg-white">

      {/* ─── Floating WhatsApp Button ─── */}
      <a
        href={waLink("Hi! I'd like to know more about Smart School ERP.")}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-[100] flex items-center gap-2.5 bg-[#25D366] text-white px-4 py-3 rounded-full shadow-2xl shadow-[#25D366]/40 hover:bg-[#22c55e] hover:scale-105 transition-all group"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current shrink-0" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
        <span className="text-sm font-bold whitespace-nowrap">Chat with us</span>
      </a>

      {/* ─── Navigation ─── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center gap-2.5 select-none">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white font-extrabold text-xl shadow-md shadow-primary/30">
              S
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight text-gray-900 block leading-none">Smart School</span>
              <span className="text-[10px] text-gray-400 font-medium tracking-wide">School ERP Platform</span>
            </div>
          </div>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-7 text-sm font-semibold text-gray-600">
            {navLinks.map(link => (
              <a key={link.label} href={link.href} className="hover:text-primary transition-colors">{link.label}</a>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={waLink("Hi! I'd like to sign in or know more about Smart School ERP.")}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-gray-700 hover:text-primary transition-colors px-3 py-2 rounded-lg hover:bg-gray-50"
            >
              Sign In
            </a>
            <Link
              href="/dashboard"
              className="inline-flex h-10 items-center justify-center rounded-xl bg-primary px-5 text-sm font-bold text-white shadow-md shadow-primary/25 transition-all hover:bg-primary/90 hover:-translate-y-0.5"
            >
              Live Demo →
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="sm:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="sm:hidden overflow-hidden border-t border-gray-100 bg-white"
            >
              <div className="px-4 py-4 space-y-1">
                {navLinks.map(link => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="flex items-center justify-between px-3 py-3 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                    <ChevronRight className="h-4 w-4 text-gray-400" />
                  </a>
                ))}
                <div className="pt-3 border-t border-gray-100 space-y-2">
                  <a
                    href={waLink("Hi! I'd like a callback for Smart School ERP demo.")}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 h-12 rounded-xl bg-[#25D366] text-white text-sm font-bold shadow-lg"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" xmlns="http://www.w3.org/2000/svg">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                    WhatsApp Us
                  </a>
                  <Link
                    href="/dashboard"
                    className="flex items-center justify-center h-12 rounded-xl bg-primary text-sm font-bold text-white shadow-lg shadow-primary/25"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Live Demo →
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ─── Hero ─── */}
      <section className="pt-28 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 overflow-hidden relative">
        <div className="absolute top-0 left-0 right-0 h-[600px] bg-gradient-to-br from-primary/5 via-primary/3 to-white -z-10" />
        <div className="absolute top-40 right-0 w-72 h-72 rounded-full bg-primary/8 blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-bold mb-7 border border-primary/20 shadow-sm">
              <Globe className="h-4 w-4" />
              India's Fastest-Growing School ERP — 1,200+ Schools Across 18 States
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[72px] xl:text-[80px] font-extrabold text-gray-900 tracking-tight mb-7 leading-[1.08]">
              Run your school like
              <br className="hidden md:block" />
              a{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-violet-500 to-purple-600">
                modern enterprise.
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed">
              Ditch the spreadsheets and legacy software. Smart School gives schools across India a fast, beautiful platform to manage fees, attendance, exams, and parent communication — all in one place.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/dashboard"
                className="w-full sm:w-auto inline-flex h-14 items-center justify-center rounded-xl bg-primary px-8 text-base font-bold text-white shadow-xl shadow-primary/25 transition-all hover:bg-primary/90 hover:scale-105"
              >
                Get Started Free
                <ChevronRight className="ml-2 h-5 w-5" />
              </Link>
              <a
                href={waLink("Hi! I'd like to book a free demo of Smart School ERP for my school.")}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex h-14 items-center justify-center rounded-xl border-2 border-gray-200 px-8 text-base font-bold text-gray-700 hover:border-[#25D366]/50 hover:bg-[#25D366]/5 hover:text-[#25D366] transition-all gap-2.5"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                Book a Callback
              </a>
            </div>

            <p className="text-sm text-gray-400 mt-5 flex items-center justify-center gap-2">
              <Shield className="h-4 w-4 text-green-500" />
              No credit card required · Free data migration · Go live in 48 hours
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
          >
            {stats.map((s, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 text-center">
                <p className="text-2xl sm:text-3xl font-extrabold text-gray-900">{s.value}</p>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mt-1.5">{s.label}</p>
              </div>
            ))}
          </motion.div>

          {/* Dashboard preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-16 relative mx-auto max-w-5xl"
          >
            <div className="rounded-2xl border border-gray-200 bg-white shadow-2xl shadow-gray-200/80 p-2 md:p-3 relative overflow-hidden">
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white/90 to-transparent z-10 pointer-events-none" />
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2000"
                alt="Smart School Dashboard"
                className="rounded-xl w-full h-[220px] sm:h-[380px] md:h-[480px] object-cover object-top"
              />
              <motion.div
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.9 }}
                className="absolute -left-4 md:-left-10 top-1/4 z-20 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 hidden md:block"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center">
                    <Wallet className="h-4 w-4 text-emerald-600" />
                  </div>
                  <span className="text-sm font-bold text-gray-900">Fee Collected</span>
                </div>
                <p className="text-2xl font-extrabold text-emerald-600">₹4.2L</p>
                <p className="text-xs text-gray-400 font-medium mt-1">↑ 12% from last week</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 1.1 }}
                className="absolute -right-4 md:-right-10 top-1/3 z-20 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 hidden md:block"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                    <Users className="h-4 w-4 text-blue-600" />
                  </div>
                  <span className="text-sm font-bold text-gray-900">Attendance</span>
                </div>
                <p className="text-2xl font-extrabold text-blue-600">94.2%</p>
                <p className="text-xs text-gray-400 font-medium mt-1">↑ Today's rate</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── Trusted by logos ─── */}
      <section className="py-12 border-y border-gray-100 bg-gray-50/60 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-gray-400 mb-8">
            Trusted by schools across India — Delhi · Mumbai · Bangalore · Lucknow · Hyderabad · Pune and more
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4">
            {logos.map((l, i) => (
              <div key={i} className="flex items-center gap-2 text-gray-400 hover:text-gray-600 transition-colors">
                <GraduationCap className="h-4 w-4 shrink-0 text-primary/50" />
                <span className="text-sm font-semibold whitespace-nowrap">{l.name}</span>
                <span className="text-xs text-gray-300 font-medium">{l.city}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── How it Works ─── */}
      <section id="how-it-works" className="py-20 sm:py-24 bg-white px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-5 border border-blue-100">
              Simple Onboarding — Pan India
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">Live in 48 hours.</h2>
            <p className="text-gray-500 max-w-xl mx-auto text-lg">We handle everything remotely. No IT department needed. No disruption to your school.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 relative">
            <div className="hidden md:block absolute top-12 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent z-0" />
            {[
              { icon: PhoneCall, num: "01", title: "Video Demo & Discovery", desc: "We do a free 30-minute video call or WhatsApp demo. We understand your school's structure, software, and needs." },
              { icon: Zap, num: "02", title: "Data Migration", desc: "Send us your Excel sheets. Our team imports all students, staff, past fee records, and exam data with zero data loss." },
              { icon: Laptop, num: "03", title: "Training & Go Live", desc: "1-hour remote training for your admin staff. WhatsApp support for 30 days. You're live and collecting fees digitally." },
            ].map((step, i) => (
              <div key={i} className="relative z-10 bg-gray-50 hover:bg-white p-8 rounded-2xl border border-gray-100 hover:border-primary/20 hover:shadow-lg transition-all text-center group">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-extrabold px-3 py-1 rounded-full">{step.num}</div>
                <div className="h-16 w-16 mx-auto rounded-2xl bg-primary text-white flex items-center justify-center mb-6 shadow-lg shadow-primary/30 group-hover:scale-110 transition-transform">
                  <step.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-500 leading-relaxed text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Features ─── */}
      <section id="features" className="py-20 sm:py-24 bg-gray-50 border-y border-gray-100 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-5 border border-primary/20">
              Full-Featured Platform
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">Everything your school needs.</h2>
            <p className="text-gray-500 max-w-xl mx-auto text-lg">One platform replaces 6+ tools. No more juggling spreadsheets, WhatsApp groups, and separate fee software.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: (idx % 4) * 0.08 }}
                className="bg-white hover:bg-primary group p-6 rounded-2xl border border-gray-100 hover:border-primary hover:shadow-xl hover:shadow-primary/15 transition-all duration-300 cursor-pointer"
              >
                <div className="h-12 w-12 rounded-xl bg-primary/10 group-hover:bg-white/20 flex items-center justify-center mb-5 text-primary group-hover:text-white transition-colors">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-base font-bold text-gray-900 group-hover:text-white mb-2 transition-colors">{feature.name}</h3>
                <p className="text-gray-500 group-hover:text-white/80 leading-relaxed text-sm transition-colors">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WhatsApp Banner ─── */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-[#25D366]/10 via-[#25D366]/5 to-white rounded-3xl border border-[#25D366]/20 p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="flex-shrink-0 h-20 w-20 md:h-24 md:w-24 rounded-3xl bg-[#25D366] flex items-center justify-center shadow-xl shadow-[#25D366]/30">
              <svg viewBox="0 0 24 24" className="h-10 w-10 md:h-12 md:w-12 fill-white" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
            </div>
            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#25D366]/15 text-[#25D366] text-xs font-bold uppercase tracking-wider mb-4 border border-[#25D366]/25">
                Built-in WhatsApp Automation
              </div>
              <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-3">
                Parents get updates on WhatsApp — automatically.
              </h3>
              <p className="text-gray-500 max-w-xl text-base leading-relaxed">
                Attendance marked → WhatsApp sent. Fee due → reminder sent. Exam result → report card shared. All without a single manual step from your staff.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 justify-center md:justify-start">
                {["Fee Reminders", "Attendance Alerts", "Exam Schedules", "Holiday Notices", "Report Cards"].map(tag => (
                  <span key={tag} className="px-3 py-1.5 bg-[#25D366]/10 text-[#25D366] text-xs font-semibold rounded-full border border-[#25D366]/20">{tag}</span>
                ))}
              </div>
            </div>
            <div className="shrink-0">
              <a
                href={waLink("Hi! I'd like to see a live demo of Smart School's WhatsApp automation feature.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 h-12 px-7 rounded-xl bg-[#25D366] text-white font-bold text-sm shadow-lg shadow-[#25D366]/30 hover:bg-[#22c55e] transition-colors whitespace-nowrap"
              >
                See It Live <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Pricing ─── */}
      <section id="pricing" className="py-20 sm:py-24 bg-gray-950 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-white text-xs font-bold uppercase tracking-wider mb-5 border border-white/20">
              Transparent Pricing
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4">Simple, flat pricing.</h2>
            <p className="text-gray-400 max-w-xl mx-auto text-lg">No hidden charges. No per-student fees. Unlimited users on every plan. Serving schools across India.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto items-start">
            {/* Starter */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col hover:border-white/25 transition-colors">
              <h3 className="text-xl font-bold text-white mb-1">Starter</h3>
              <p className="text-gray-400 text-sm mb-7">For play schools and primary schools up to 500 students.</p>
              <div className="mb-7">
                <span className="text-5xl font-extrabold text-white">₹8,999</span>
                <span className="text-gray-400 ml-1">/month</span>
                <p className="text-xs text-gray-500 mt-2">Billed annually · ₹1,07,988/yr</p>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {["Up to 500 Students", "Fee Management & UPI", "Basic Attendance", "SMS Integration (Add-on)", "Email + Chat Support"].map(f => (
                  <li key={f} className="flex items-center gap-3 text-gray-300 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => openWhatsApp("Starter")}
                className="w-full h-12 rounded-xl bg-white/10 text-white hover:bg-white/20 font-semibold text-sm transition-colors"
              >
                Get Started — WhatsApp Us
              </button>
            </div>

            {/* Pro */}
            <div className="bg-primary rounded-3xl p-8 flex flex-col relative shadow-2xl shadow-primary/30 md:-translate-y-4">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-400 text-amber-900 px-4 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider whitespace-nowrap">
                ⭐ Most Popular
              </div>
              <h3 className="text-xl font-bold text-white mb-1">Professional</h3>
              <p className="text-white/70 text-sm mb-7">For established K–12 schools with up to 2,000 students.</p>
              <div className="mb-7">
                <span className="text-5xl font-extrabold text-white">₹14,999</span>
                <span className="text-white/60 ml-1">/month</span>
                <p className="text-xs text-white/50 mt-2">Billed annually · ₹1,79,988/yr</p>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {["Up to 2,000 Students", "Advanced Fee & UPI", "QR / Biometric Attendance", "WhatsApp Automation", "Exam & Report Cards", "Parent App Access", "Priority Phone Support"].map(f => (
                  <li key={f} className="flex items-center gap-3 text-white text-sm font-medium">
                    <CheckCircle2 className="h-4 w-4 text-white shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => openWhatsApp("Professional")}
                className="w-full h-12 rounded-xl bg-white text-primary hover:bg-gray-100 font-bold text-sm shadow-lg transition-colors"
              >
                Start Free Trial — WhatsApp Us
              </button>
            </div>

            {/* Enterprise */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col hover:border-white/25 transition-colors">
              <h3 className="text-xl font-bold text-white mb-1">Enterprise</h3>
              <p className="text-gray-400 text-sm mb-7">For school chains, group campuses, and large institutions.</p>
              <div className="mb-7">
                <span className="text-5xl font-extrabold text-white">Custom</span>
                <p className="text-xs text-gray-500 mt-2">Starting from ₹25,000/month</p>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {["Unlimited Students", "Multi-branch Management", "Custom API Integrations", "Dedicated Account Manager", "Custom Branding & Domain", "On-premise Option", "SLA Guarantee"].map(f => (
                  <li key={f} className="flex items-center gap-3 text-gray-300 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => openWhatsApp("Enterprise")}
                className="w-full h-12 rounded-xl bg-white/10 text-white hover:bg-white/20 font-semibold text-sm transition-colors"
              >
                Contact Sales — WhatsApp Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Testimonials ─── */}
      <section id="testimonials" className="py-20 sm:py-24 bg-white border-b border-gray-100 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 text-amber-700 text-xs font-bold uppercase tracking-wider mb-5 border border-amber-200">
              ⭐⭐⭐⭐⭐ Verified Reviews
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">Loved by principals across India.</h2>
            <p className="text-gray-500 text-lg">Schools from Delhi to Bangalore — see what they say.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.map((t, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: (idx % 3) * 0.1 }}
                className="bg-gray-50 hover:bg-white p-7 rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all flex flex-col"
              >
                <div className="flex gap-0.5 text-amber-400 mb-5">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="text-gray-700 mb-6 text-sm leading-relaxed flex-1">"{t.text}"</p>
                <div className="flex items-center gap-3 border-t border-gray-100 pt-5">
                  <img src={t.avatar} alt={t.name} className="h-10 w-10 rounded-full object-cover ring-2 ring-white shadow-sm" />
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">{t.name}</h4>
                    <p className="text-gray-400 text-xs font-medium">{t.role}, {t.school}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section id="faq" className="py-20 sm:py-24 bg-gray-50 border-b border-gray-100 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-5 border border-primary/20">
              FAQ
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">Common questions.</h2>
            <p className="text-gray-500 text-lg">Everything you need to know before getting started.</p>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                <button
                  className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-semibold text-gray-900 text-base">{faq.q}</span>
                  <ChevronDown className={`h-5 w-5 text-gray-400 shrink-0 transition-transform duration-200 ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {openFaq === i && (
                    <motion.div
                      key="content"
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-gray-500 leading-relaxed text-sm border-t border-gray-50 pt-3">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <p className="text-gray-500 text-sm mb-3">Still have questions? Chat with us directly.</p>
            <a
              href={waLink("Hi! I have a question about Smart School ERP.")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-[#25D366] text-white font-bold text-sm shadow-lg shadow-[#25D366]/25 hover:bg-[#22c55e] transition-colors"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section id="contact" className="py-20 sm:py-24 px-4 sm:px-6 relative overflow-hidden bg-primary text-white">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "28px 28px" }} />
        <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-white/5 blur-2xl" />

        <div className="max-w-2xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 text-white text-xs font-bold uppercase tracking-wider mb-7 border border-white/25">
            Free Demo — Available Across India
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-5 leading-tight">Ready to digitize your school?</h2>
          <p className="text-white/75 text-lg mb-4 max-w-lg mx-auto">
            Enter your number below and we'll WhatsApp you back within 2 hours — Mon to Sat, 9 AM to 7 PM.
          </p>
          <p className="text-white/60 text-base font-semibold mb-10">
            Or call / WhatsApp us directly: <a href={`tel:${PHONE}`} className="text-white underline underline-offset-2">{PHONE_DISPLAY}</a>
          </p>

          <form onSubmit={handleDemoRequest} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input
              type="tel"
              placeholder="Your 10-digit mobile number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="h-14 rounded-xl border-white/25 bg-white/15 text-white placeholder:text-white/50 focus-visible:ring-white/50 focus:bg-white/20 text-base px-5"
            />
            <button
              type="submit"
              className="h-14 px-7 rounded-xl bg-white text-primary hover:bg-gray-100 text-base font-bold shadow-lg whitespace-nowrap transition-all hover:scale-105 flex items-center justify-center gap-2"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current text-[#25D366]" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              WhatsApp Me
            </button>
          </form>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-5 text-sm text-white/50">
            <span className="flex items-center gap-1.5"><Shield className="h-3.5 w-3.5" /> Zero spam</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5" /> Free data migration</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5" /> Serving all of India</span>
          </div>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="bg-gray-950 py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white font-extrabold text-lg">S</div>
              <span className="text-xl font-extrabold text-white">Smart School</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              India's most powerful and intuitive School ERP — serving 1,200+ schools across 18 states.
            </p>
            <div className="flex gap-3 mb-5">
              {[
                { icon: Instagram, label: "Instagram", href: "#" },
                { icon: Twitter, label: "Twitter", href: "#" },
                { icon: Linkedin, label: "LinkedIn", href: "#" },
              ].map(({ icon: Icon, label, href }) => (
                <a key={label} href={href} aria-label={label} className="h-9 w-9 rounded-full bg-white/10 text-gray-400 hover:text-white hover:bg-white/20 flex items-center justify-center transition-colors">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            {/* Direct WA button in footer */}
            <a
              href={waLink("Hi! I'm interested in Smart School ERP.")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] text-white text-sm font-bold hover:bg-[#22c55e] transition-colors"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              {PHONE_DISPLAY}
            </a>
          </div>

          <div>
            <h4 className="text-white font-bold mb-5 text-sm uppercase tracking-wider">Product</h4>
            <ul className="space-y-3">
              {["Features", "Pricing", "Security", "Changelog", "Status"].map(item => (
                <li key={item}><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-5 text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-3">
              {["About Us", "Careers", "Blog", "Press Kit", "Contact"].map(item => (
                <li key={item}><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-5 text-sm uppercase tracking-wider">Contact Us</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <a
                  href={`tel:${PHONE}`}
                  className="flex items-start gap-2.5 hover:text-white transition-colors"
                >
                  <PhoneCall className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                  <span>{PHONE_DISPLAY}<br /><span className="text-xs">Call / WhatsApp · Mon–Sat 9AM–7PM</span></span>
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                <a href="mailto:hello@smartschool.in" className="hover:text-white transition-colors">hello@smartschool.in</a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                <span>Cyber Hub, Gurugram<br />Haryana 122002, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-14 pt-8 border-t border-white/10 space-y-5">
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { label: "ISO 27001 Certified", color: "text-blue-400" },
              { label: "MeitY Recognised", color: "text-emerald-400" },
              { label: "DPDP Act Compliant", color: "text-purple-400" },
              { label: "AWS Mumbai Hosted", color: "text-amber-400" },
              { label: "256-bit SSL Encrypted", color: "text-green-400" },
            ].map(badge => (
              <span key={badge.label} className={`flex items-center gap-1.5 text-xs font-semibold ${badge.color}`}>
                <CheckCircle2 className="h-3.5 w-3.5" />
                {badge.label}
              </span>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-white/10">
            <div className="text-center sm:text-left">
              <p className="text-gray-500 text-xs">© 2025 Smart School Technologies Private Limited. All rights reserved.</p>
              <p className="text-gray-600 text-[11px] mt-0.5">CIN: U72900HR2021PTC095218 · GSTIN: 06AABCS1429B1ZX · Gurugram, Haryana</p>
            </div>
            <div className="flex gap-5">
              {["Privacy Policy", "Terms of Service", "Refund Policy"].map(item => (
                <a key={item} href="#" className="text-gray-500 hover:text-white transition-colors text-xs">{item}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
