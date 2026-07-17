import { ReactNode, useState } from "react"
import { useLocation } from "wouter"
import { Sidebar } from "./Sidebar"
import { Bell, Search, Menu, ChevronRight, X } from "lucide-react"
import { toast } from "sonner"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

const routeNames: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/students': 'Students',
  '/teachers': 'Teachers',
  '/parents': 'Parents',
  '/fees': 'Fee Management',
  '/attendance': 'Attendance',
  '/exams': 'Exams',
  '/timetable': 'Timetable',
  '/notices': 'Notices',
  '/settings': 'Settings',
}

export function DashboardLayout({ children }: { children: ReactNode }) {
  const [location] = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const pageName = routeNames[location] || 'Dashboard'

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50/50">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex">
        <Sidebar />
      </div>

      {/* Mobile Sidebar via Sheet */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="p-0 w-64 border-0" style={{ background: 'hsl(222 47% 11%)' }}>
          <Sidebar onNavigate={() => setMobileOpen(false)} />
        </SheetContent>
      </Sheet>

      <div className="flex flex-1 flex-col overflow-hidden relative">
        {/* Header */}
        <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between border-b border-gray-200 bg-white/90 backdrop-blur-md px-4 md:px-6">
          <div className="flex items-center gap-3">
            <button
              className="md:hidden p-2 -ml-1 text-gray-500 hover:bg-gray-100 rounded-lg active:scale-95 transition-all"
              onClick={() => setMobileOpen(true)}
              aria-label="Open sidebar"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="hidden md:flex items-center text-sm font-medium text-gray-500">
              <span className="text-gray-400">Smart School</span>
              <ChevronRight className="mx-2 h-4 w-4 text-gray-300" />
              <span className="text-gray-900 font-semibold">{pageName}</span>
            </div>
            {/* Mobile page title */}
            <span className="md:hidden text-base font-semibold text-gray-900">{pageName}</span>
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            {/* Desktop search */}
            <div className="relative hidden lg:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search students, fees, notices..."
                className="h-9 w-[280px] xl:w-[340px] rounded-full border border-gray-200 bg-gray-50/50 pl-9 pr-4 text-sm outline-none transition-all placeholder:text-gray-400 focus:bg-white focus:border-primary/30 focus:ring-2 focus:ring-primary/20"
              />
            </div>

            {/* Mobile search icon */}
            <button
              className="lg:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors"
              onClick={() => toast.info("Search students, fees, notices...")}
            >
              <Search className="h-5 w-5" />
            </button>

            {/* Notifications */}
            <button
              className="relative text-gray-500 hover:text-gray-900 transition-colors p-2 rounded-full hover:bg-gray-100"
              onClick={() => toast.info("3 new notifications: Fee payment received, Leave request, PTM reminder")}
            >
              <Bell className="h-5 w-5" />
              <span className="absolute right-2 top-2 flex h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
            </button>

            {/* User menu */}
            <div className="flex items-center gap-3 pl-2 md:pl-4 md:border-l border-gray-200">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-2 outline-none">
                    <div className="text-right hidden sm:block">
                      <p className="text-sm font-semibold leading-none text-gray-900">Dr. Ramesh Kumar</p>
                      <p className="text-xs text-gray-500 mt-0.5 font-medium">Principal</p>
                    </div>
                    <Avatar className="h-9 w-9 border-2 border-gray-200 shadow-sm transition-transform hover:scale-105">
                      <AvatarImage src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="Dr. Ramesh Kumar" />
                      <AvatarFallback className="bg-primary/10 text-primary font-bold text-sm">RK</AvatarFallback>
                    </Avatar>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 mt-2">
                  <DropdownMenuLabel>
                    <div>
                      <p className="font-semibold">Dr. Ramesh Kumar</p>
                      <p className="text-xs text-gray-500 font-normal mt-0.5">principal@smartschool.in</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => toast.info("Profile settings")}>Profile Settings</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => toast.info("Change password")}>Change Password</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => toast.info("Notification preferences")}>Notifications</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-red-600 focus:bg-red-50 focus:text-red-600">
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 xl:p-8 scroll-smooth">
          <div className="mx-auto max-w-7xl animate-in fade-in slide-in-from-bottom-4 duration-500">
            {children}
          </div>
        </main>
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/919311723941?text=Hi%21%20I%27m%20exploring%20Smart%20School%20ERP%20and%20would%20like%20to%20know%20more."
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-[100] flex items-center gap-2.5 bg-[#25D366] text-white px-4 py-3 rounded-full shadow-2xl shadow-[#25D366]/40 hover:bg-[#22c55e] hover:scale-105 transition-all"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current shrink-0" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
        <span className="text-sm font-bold whitespace-nowrap">Chat with us</span>
      </a>
    </div>
  )
}
