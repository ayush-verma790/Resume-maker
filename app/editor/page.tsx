"use client"

import { useState, useEffect } from "react"
import Navigation from "@/components/navigation"
import { type User, type Resume, db } from "@/lib/db"
import { mockUser } from "@/lib/db"
import { Save, X } from "lucide-react"
import Link from "next/link"

export default function EditorPage() {
  const [user, setUser] = useState<User>(mockUser)
  const [resume, setResume] = useState<Resume | null>(null)
  const [summary, setSummary] = useState("")
  const [template, setTemplate] = useState("modern")
  const [color, setColor] = useState("#3B82F6")
  const [loading, setLoading] = useState(true)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const loadResume = async () => {
      const data = await db.getResume(user.id)
      setResume(data)
      setSummary(data.summary)
      setTemplate(data.template)
      setColor(data.color)
      setLoading(false)
    }

    loadResume()
  }, [user.id])

  const handleSave = async () => {
    if (resume) {
      await db.updateResume(user.id, {
        summary,
        template: template as "modern" | "classic" | "minimal",
        color,
      })
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation user={user} />
        <div className="container-custom py-12 flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-primary-light border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-muted">Loading editor...</p>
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
            <h1 className="section-title">Resume Editor</h1>
            <p className="section-subtitle">Customize your resume appearance and content</p>
          </div>
          <div className="flex gap-3">
            <Link href="/resume" className="btn-secondary flex items-center gap-2">
              <X size={18} /> Cancel
            </Link>
            <button onClick={handleSave} className="btn-primary flex items-center gap-2">
              <Save size={18} /> Save Changes
            </button>
          </div>
        </div>

        {/* Editor Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Editor Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Professional Summary */}
            <div className="card p-6">
              <h2 className="text-lg font-bold text-foreground mb-4">Professional Summary</h2>
              <textarea
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                rows={6}
                placeholder="Write a compelling professional summary..."
              />
              <p className="text-xs text-muted mt-2">{summary.length} characters</p>
            </div>

            {/* Template Selection */}
            <div className="card p-6">
              <h2 className="text-lg font-bold text-foreground mb-4">Template</h2>
              <div className="grid grid-cols-3 gap-4">
                {["modern", "classic", "minimal"].map((t) => (
                  <button
                    key={t}
                    onClick={() => setTemplate(t)}
                    className={`p-4 rounded-lg border-2 transition-all capitalize font-medium ${
                      template === t
                        ? "border-primary bg-primary-light text-primary"
                        : "border-border text-foreground hover:border-primary"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selection */}
            <div className="card p-6">
              <h2 className="text-lg font-bold text-foreground mb-4">Accent Color</h2>
              <div className="grid grid-cols-5 gap-4">
                {["#3B82F6", "#8B5CF6", "#EC4899", "#F59E0B", "#10B981", "#EF4444", "#06B6D4", "#6366F1"].map((c) => (
                  <button
                    key={c}
                    onClick={() => setColor(c)}
                    className={`w-full aspect-square rounded-lg border-4 transition-all ${
                      color === c ? "border-foreground" : "border-border"
                    }`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Preview Panel */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-24">
              <h2 className="text-lg font-bold text-foreground mb-4">Preview</h2>

              <div className="rounded-lg p-6 text-white space-y-4" style={{ backgroundColor: color }}>
                <div>
                  <h3 className="text-2xl font-bold">{user.name}</h3>
                  <p className="text-sm opacity-90">{user.title}</p>
                </div>

                <div className="text-sm opacity-90 line-clamp-4">{summary}</div>

                <div className="pt-4 border-t border-white/20">
                  <p className="text-xs opacity-75">Template: {template}</p>
                </div>
              </div>

              {saved && (
                <div className="mt-4 p-3 bg-success/10 text-success rounded-lg text-sm font-medium">
                  ✓ Changes saved successfully
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
