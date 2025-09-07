"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  GraduationCap,
  LayoutDashboard,
  Users,
  Calendar,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  User,
  X,
} from "lucide-react"
import type { User as UserType } from "@/types/user"

interface SidebarProps {
  user: UserType
  isMobileOpen?: boolean
  onMobileClose?: () => void
}

export function Sidebar({ user, isMobileOpen = false, onMobileClose }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()

  const teacherNavItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/dashboard/students", label: "Students", icon: Users },
    { href: "/dashboard/attendance", label: "Attendance", icon: Calendar },
    { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
    { href: "/dashboard/settings", label: "Settings", icon: Settings },
  ]

  const studentNavItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/dashboard/my-attendance", label: "My Attendance", icon: Calendar },
    { href: "/dashboard/profile", label: "Profile", icon: User },
  ]

  const navItems = user.role === "teacher" ? teacherNavItems : studentNavItems

  return (
    <>
      {isMobileOpen && <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={onMobileClose} />}

      <div
        className={cn(
          "bg-sidebar border-r border-sidebar-border transition-all duration-300 flex-shrink-0",
          "hidden md:flex",
          collapsed ? "w-16" : "w-64",
          "md:relative fixed inset-y-0 left-0 z-50",
          isMobileOpen ? "flex" : "hidden md:flex",
          "md:w-auto w-64",
        )}
      >
        <div className="flex h-full flex-col w-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
            <div className="flex items-center justify-between w-full">
              {!collapsed && (
                <div className="flex items-center space-x-2">
                  <div className="bg-sidebar-primary rounded-lg p-2">
                    <GraduationCap className="h-5 w-5 text-sidebar-primary-foreground" />
                  </div>
                  <div className="hidden md:block">
                    <h2 className="text-sm font-semibold text-sidebar-foreground">Attendance</h2>
                    <p className="text-xs text-sidebar-foreground/70">System</p>
                  </div>
                </div>
              )}

              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onMobileClose}
                  className="text-sidebar-foreground hover:bg-sidebar-accent md:hidden"
                >
                  <X className="h-4 w-4" />
                </Button>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setCollapsed(!collapsed)}
                  className="text-sidebar-foreground hover:bg-sidebar-accent hidden md:flex"
                >
                  {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
                </Button>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href

              return (
                <Link key={item.href} href={item.href} onClick={onMobileClose}>
                  <div
                    className={cn(
                      "flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors",
                      isActive
                        ? "bg-sidebar-primary text-sidebar-primary-foreground"
                        : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                      collapsed && "md:justify-center",
                    )}
                  >
                    <Icon className="h-5 w-5 flex-shrink-0" />
                    <span className={cn("text-sm font-medium", collapsed && "hidden md:hidden lg:inline-block")}>
                      {item.label}
                    </span>
                  </div>
                </Link>
              )
            })}
          </nav>

          {/* User Info */}
          <div className="p-4 border-t border-sidebar-border">
            <div className={cn("flex items-center space-x-3", collapsed && "md:justify-center")}>
              <div className="bg-sidebar-accent rounded-full p-2">
                <User className="h-4 w-4 text-sidebar-accent-foreground" />
              </div>
              <div className={cn("flex-1 min-w-0", collapsed && "hidden md:hidden lg:block")}>
                <p className="text-sm font-medium text-sidebar-foreground truncate">{user.name}</p>
                <p className="text-xs text-sidebar-foreground/70 capitalize">{user.role}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
