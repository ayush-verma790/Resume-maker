"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import Dashboard from "@/components/dashboard"
import { mockUser } from "@/lib/db"

export default function Home() {
  const [user, setUser] = useState(mockUser)

  return (
    <div className="min-h-screen bg-background">
      <Navigation user={user} />
      <Dashboard user={user} />
    </div>
  )
}
