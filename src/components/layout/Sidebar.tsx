import { useState } from "react"
import { Link, useLocation } from "wouter"
import { toast } from "sonner"
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  CalendarCheck, 
  Wallet, 
  FileText, 
  CalendarDays, 
  Bell,
  Settings,
  UserCircle,
  LogOut,
  ChevronRight,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Students', href: '/students', icon: GraduationCap },
  { name: 'Teachers', href: '/teachers', icon: Users },
  { name: 'Parents', href: '/parents', icon: UserCircle },
  { name: 'Attendance', href: '/attendance', icon: CalendarCheck },
  { name: 'Fees', href: '/fees', icon: Wallet, badge: '5' },
  { name: 'Exams', href: '/exams', icon: FileText },
  { name: 'Timetable', href: '/timetable', icon: CalendarDays },
  { name: 'Notices', href: '/notices', icon: Bell, badge: '3' },
  { name: 'Settings', href: '/settings', icon: Settings },
]

const roles = ['Admin', 'Teacher', 'Student', 'Parent']

interface SidebarProps {
  onNavigate?: () => void
}

export function Sidebar({ onNavigate }: SidebarProps = {}) {
  const [location] = useLocation()
  const [activeRole, setActiveRole] = useState('Admin')

  return (
    <div className="flex h-full w-64 flex-col border-r bg-sidebar z-20">
      {/* Logo */}
      <div className="flex h-16 shrink-0 items-center px-5 border-b border-sidebar-border">
        <Link href="/" className="flex items-center gap-2.5 group" onClick={onNavigate}>
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground font-extrabold text-lg shadow-lg shadow-primary/40 group-hover:scale-105 transition-transform">
            S
          </div>
          <div>
            <span className="text-base font-bold text-sidebar-foreground tracking-tight block leading-none">Smart School</span>
            <span className="text-[10px] text-sidebar-foreground/40 font-medium tracking-wide">ERP Platform</span>
          </div>
        </Link>
      </div>

      {/* Role Switcher */}
      <div className="px-4 py-3 shrink-0 border-b border-sidebar-border/50">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-sidebar-foreground/40 mb-2 px-1">View as</p>
        <div className="bg-sidebar-accent/40 p-1 rounded-lg flex gap-0.5">
          {roles.map(role => (
            <button
              key={role}
              onClick={() => { setActiveRole(role); toast.info(`Switched to ${role} view`) }}
              className={cn(
                "flex-1 text-[10px] font-bold uppercase tracking-wide py-1.5 rounded-md transition-all",
                activeRole === role 
                  ? "bg-primary text-primary-foreground shadow-sm" 
                  : "text-sidebar-foreground/50 hover:text-sidebar-foreground hover:bg-sidebar-accent/60"
              )}
            >
              {role}
            </button>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto scrollbar-none py-3">
        <div className="px-5 pb-2 text-[10px] font-semibold text-sidebar-foreground/40 uppercase tracking-widest">
          Main Menu
        </div>
        <nav className="space-y-0.5 px-3">
          {navigation.map((item) => {
            const isActive = location === item.href
            return (
              <Link 
                key={item.name} 
                href={item.href}
                onClick={onNavigate}
                className={cn(
                  "group flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150",
                  isActive 
                    ? "bg-primary text-primary-foreground shadow-sm shadow-primary/30" 
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
                )}
              >
                <div className="flex items-center gap-3">
                  <item.icon className={cn(
                    "h-4 w-4 shrink-0 transition-colors",
                    isActive ? "text-primary-foreground" : "text-sidebar-foreground/40 group-hover:text-sidebar-foreground/70"
                  )} />
                  <span>{item.name}</span>
                </div>
                <div className="flex items-center gap-1">
                  {item.badge && (
                    <span className={cn(
                      "flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[10px] font-bold",
                      isActive ? "bg-white/20 text-white" : "bg-red-500/90 text-white"
                    )}>
                      {item.badge}
                    </span>
                  )}
                  {isActive && <ChevronRight className="h-3.5 w-3.5 text-primary-foreground/60" />}
                </div>
              </Link>
            )
          })}
        </nav>
      </div>
      
      {/* User Footer */}
      <div className="p-4 shrink-0 border-t border-sidebar-border">
        <div className="flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-sidebar-accent/40 transition-colors cursor-pointer">
          <Avatar className="h-9 w-9 border border-sidebar-border shadow-sm">
            <AvatarImage src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="Dr. Ramesh Kumar" />
            <AvatarFallback className="bg-primary/20 text-primary font-bold text-sm">RK</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-sidebar-foreground truncate">Dr. Ramesh Kumar</p>
            <p className="text-xs text-sidebar-foreground/50 truncate">Principal</p>
          </div>
          <button
            className="text-sidebar-foreground/40 hover:text-red-400 transition-colors p-1 rounded-md"
            onClick={() => toast.success("Signed out successfully")}
            title="Sign out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
