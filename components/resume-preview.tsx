"use client"

import type { Resume, User } from "@/lib/db"
import { Mail, Phone, MapPin, Globe, Award, Briefcase, BookOpen, Code } from "lucide-react"

interface ResumePreviewProps {
  resume: Resume
  user: User
}

export default function ResumePreview({ resume, user }: ResumePreviewProps) {
  const typeIcons = {
    internship: <Briefcase className="w-4 h-4" />,
    course: <BookOpen className="w-4 h-4" />,
    project: <Code className="w-4 h-4" />,
    hackathon: <Award className="w-4 h-4" />,
  }

  const formatDate = (dateStr: string) => {
    const [year, month] = dateStr.split("-")
    const date = new Date(Number.parseInt(year), Number.parseInt(month) - 1)
    return date.toLocaleDateString("en-US", { month: "short", year: "numeric" })
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Preview */}
      <div className="lg:col-span-2">
        <div
          className="bg-card rounded-lg shadow-lg p-12 border-l-4 text-foreground"
          style={{ borderLeftColor: resume.color }}
        >
          {/* Header */}
          <div className="mb-8 pb-8 border-b-2 border-border">
            <h1 className="text-4xl font-bold text-foreground mb-2">{user.name}</h1>
            <p className="text-xl text-primary font-semibold mb-4">{user.title}</p>
            <p className="text-foreground mb-4 leading-relaxed">{resume.summary}</p>

            {/* Contact Info */}
            <div className="flex flex-wrap gap-6 text-sm text-muted">
              <div className="flex items-center gap-2">
                <Mail size={16} />
                <span>{user.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} />
                <span>{user.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span>{user.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe size={16} />
                <span>{user.website}</span>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="mb-8">
            <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
              <Code size={20} style={{ color: resume.color }} />
              Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {resume.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 rounded-full text-sm font-medium text-white"
                  style={{ backgroundColor: resume.color }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Achievements by Type */}
          {["internship", "course", "project", "hackathon"].map((type) => {
            const typeAchievements = resume.achievements.filter((a) => a.type === type)
            if (typeAchievements.length === 0) return null

            const typeLabel = {
              internship: "Experience",
              course: "Education & Courses",
              project: "Projects",
              hackathon: "Hackathons & Competitions",
            }[type]

            return (
              <div key={type} className="mb-8">
                <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                  {typeIcons[type as keyof typeof typeIcons]}
                  {typeLabel}
                </h2>

                <div className="space-y-6">
                  {typeAchievements.map((achievement) => (
                    <div key={achievement.id} className="border-l-2 border-border pl-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-bold text-foreground text-base">{achievement.title}</h3>
                          <p className="text-sm font-semibold text-primary">{achievement.organization}</p>
                        </div>
                        <span className="text-xs text-muted whitespace-nowrap ml-4">
                          {formatDate(achievement.startDate)} - {formatDate(achievement.endDate)}
                        </span>
                      </div>
                      <p className="text-sm text-foreground mt-2">{achievement.description}</p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {achievement.skills.map((skill) => (
                          <span key={skill} className="text-xs bg-surface text-foreground px-2 py-1 rounded">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Sidebar */}
      <div className="lg:col-span-1">
        <div className="card p-6 sticky top-24">
          <h3 className="font-bold text-foreground mb-4">Resume Settings</h3>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground block mb-2">Template</label>
              <select className="w-full px-3 py-2 border border-border rounded-lg text-sm bg-background text-foreground">
                <option>Modern</option>
                <option>Classic</option>
                <option>Minimal</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground block mb-2">Accent Color</label>
              <div className="flex gap-2">
                {["#3B82F6", "#8B5CF6", "#EC4899", "#F59E0B", "#10B981"].map((color) => (
                  <button
                    key={color}
                    className="w-8 h-8 rounded-lg border-2 border-border hover:border-foreground transition-colors"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground block mb-2">Sections</label>
              <div className="space-y-2">
                {["Experience", "Education", "Projects", "Skills"].map((section) => (
                  <label key={section} className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
                    <span className="text-sm text-foreground">{section}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
