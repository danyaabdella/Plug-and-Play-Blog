"use client"

import { Button } from "@/components/ui/button"
import { Shield, LogOut } from "lucide-react"
import { useEffect, useState } from "react"

export function AdminNav() {
  const [email, setEmail] = useState<string | null>(null)

  useEffect(() => {
    setEmail(localStorage.getItem("demo_user_email"))
  }, [])

  function signOut() {
    localStorage.removeItem("demo_user_email")
    window.location.href = "/admin/login"
  }

  return (
    <header className="sticky top-0 z-30 border-b bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 font-semibold">
          <Shield className="h-5 w-5 text-rose-600" />
          <span>Admin</span>
        </div>
        <div className="flex items-center gap-3">
          {email && <span className="text-sm text-muted-foreground">{email}</span>}
          <Button variant="outline" onClick={signOut}>
            <LogOut className="h-4 w-4 mr-2" />
            Sign out
          </Button>
        </div>
      </div>
    </header>
  )
}
