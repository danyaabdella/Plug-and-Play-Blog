"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { supabase } from "@/lib/supabaseClient"

export function LoginCard() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const { toast } = useToast()
  const router = useRouter()
  const supaBase = supabase()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      console.log("Attempting login with:", { email, password })
      const { data, error } = await supaBase.auth.signInWithPassword({
        email,
        password,
      })
      console.log("SignIn Response:", { data, error })

      if (error) {
        console.log("Triggering toast for error:", error)
        toast({
          variant: "destructive",
          title: "Login Failed",
          description: error.message || "Invalid email or password",
        })
        setTimeout(() => {
          setError("Please enter a valid email and password (min 8 characters)")
          setLoading(false)
        }, 800)
      } else {
        const { data: sessionData, error: sessionError } = await supaBase.auth.getSession()
        console.log("Session Response:", { sessionData, sessionError })
        if (sessionError || !sessionData.session) {
          console.log("Triggering toast for session error:", sessionError)
          toast({
            variant: "destructive",
            title: "Session Error",
            description: sessionError?.message || "Unable to establish session",
          })
        } else {
          console.log("Triggering success toast")
          toast({ title: "Login Successful" })
          setTimeout(() => router.push("/admin/blog"), 500)
        }
      }
    } catch (err: any) {
      console.log("Caught unexpected error:", err)
      toast({
        variant: "destructive",
        title: "Error",
        description: err.message || "An unexpected error occurred",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="max-w-md w-full">
      <CardHeader>
        <CardTitle>Sign in to Admin</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <Button type="submit" className="bg-rose-600 hover:bg-rose-700" disabled={loading}>
            {loading ? "Please wait..." : "Sign In"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}