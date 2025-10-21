"use client"

import { useState, useEffect } from "react"
import Navigation from "@/components/navigation"
import ResumePreview from "@/components/resume-preview"
import { type User, type Resume, db } from "@/lib/db"
import { mockUser } from "@/lib/db"
import { Download, Edit2, Share2 } from "lucide-react"
import Link from "next/link"

export default function ResumePage() {
  const [user, setUser] = useState<User>(mockUser)
  const [resume, setResume] = useState<Resume | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadResume = async () => {
      const data = await db.getResume(user.id)
      setResume(data)
      setLoading(false)
    }

    loadResume()
  }, [user.id])

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation user={user} />
        <div className="container-custom py-12 flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-primary-light border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-muted">Loading your resume...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation user={user} />

      <main className="container-custom py-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
          <div>
            <h1 className="section-title">Your Resume</h1>
            <p className="section-subtitle">Professional summary generated from your achievements</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button className="btn-secondary flex items-center gap-2">
              <Download size={18} /> Download
            </button>
            <button className="btn-secondary flex items-center gap-2">
              <Share2 size={18} /> Share
            </button>
            <Link href="/editor" className="btn-primary flex items-center gap-2">
              <Edit2 size={18} /> Customize
            </Link>
          </div>
        </div>

        {/* Resume Preview */}
        {resume && <ResumePreview resume={resume} user={user} />}
      </main>
    </div>
  )
}
