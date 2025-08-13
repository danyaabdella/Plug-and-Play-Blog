"use client"

import { BLOG_CATEGORIES, type BlogCategory } from "@/lib/blog/types"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { LogOut, Shield } from "lucide-react"

interface SidebarProps {
  activeCategory: BlogCategory
  onCategoryChange: (category: BlogCategory) => void
  userEmail: string
  onLogout: () => void
}

export function Sidebar({ activeCategory, onCategoryChange, userEmail, onLogout }: SidebarProps) {
  return (
    <div className="w-64 h-screen bg-white border-r border-gray-200 flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-rose-600 rounded-lg flex items-center justify-center">
            <Shield className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg">Blog Admin</h1>
            <p className="text-xs text-muted-foreground">Content Management</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 p-4">
        <nav className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">Categories</p>
          {BLOG_CATEGORIES.map((category) => (
            <Button
              key={category.value}
              variant={activeCategory === category.value ? "default" : "ghost"}
              className={cn(
                "w-full justify-start gap-3 h-12",
                activeCategory === category.value ? "bg-rose-600 hover:bg-rose-700 text-white" : "hover:bg-gray-100",
              )}
              onClick={() => onCategoryChange(category.value)}
            >
              <span className="text-lg">{category.icon}</span>
              <span className="font-medium">{category.label}</span>
            </Button>
          ))}
        </nav>
      </div>

      {/* User Info & Logout */}
      <div className="p-4 border-t border-gray-200">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
              <span className="text-sm font-medium">{userEmail.charAt(0).toUpperCase()}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{userEmail}</p>
              <p className="text-xs text-muted-foreground">Administrator</p>
            </div>
          </div>
          <Button variant="outline" className="w-full bg-transparent" onClick={onLogout}>
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </div>
    </div>
  )
}
