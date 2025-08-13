"use client"

import { LoginCard } from "@/components/auth/login-card"

export default function AdminLoginPage() {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(75%_65%_at_50%_-20%,rgb(251_113_133/0.35),transparent),radial-gradient(60%_55%_at_50%_30%,rgb(244_114_182/0.25),transparent)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 md:grid-cols-2">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1 text-xs">
            <span className="h-3.5 w-3.5 rounded-full bg-rose-600" aria-hidden="true" />
            {"Admin Access"}
          </div>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            {"Manage content confidently."}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            {"Sign in to create and organize Jobs, Announcements, New Products, and Discounts."}
          </p>
        </div>
        <div className="flex justify-center">
          <LoginCard />
        </div>
      </div>
    </main>
  )
}
