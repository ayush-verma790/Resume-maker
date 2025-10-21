"use client"

import { useState, useEffect } from "react"
import Navigation from "@/components/navigation"
import AchievementCard from "@/components/achievement-card"
import AchievementForm from "@/components/achievement-form"
import { type User, type Achievement, db } from "@/lib/db"
import { mockUser } from "@/lib/db"
import { Plus, Filter, Zap, BookOpen, Code, Award } from "lucide-react"

export default function AchievementsPage() {
  const [user, setUser] = useState<User>(mockUser)
  const [achievements, setAchievements] = useState<Achievement[]>([])
  const [filter, setFilter] = useState<string>("all")
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingAchievement, setEditingAchievement] = useState<Achievement | undefined>()

  useEffect(() => {
    const loadAchievements = async () => {
      const data = await db.getAchievements(user.id)
      setAchievements(data)
      setLoading(false)
    }

    loadAchievements()
  }, [user.id])

  const typeIcons = {
    internship: <Zap className="w-5 h-5" />,
    course: <BookOpen className="w-5 h-5" />,
    project: <Code className="w-5 h-5" />,
    hackathon: <Award className="w-5 h-5" />,
  }

  const typeLabels = {
    internship: "Internships",
    course: "Courses",
    project: "Projects",
    hackathon: "Hackathons",
  }

  const filteredAchievements = filter === "all" ? achievements : achievements.filter((a) => a.type === filter)

  const handleAddAchievement = async (data: Omit<Achievement, "id" | "userId">) => {
    const newAchievement = await db.addAchievement(user.id, data)
    setAchievements([...achievements, newAchievement])
    setShowForm(false)
  }

  const handleEditAchievement = async (data: Omit<Achievement, "id" | "userId">) => {
    if (editingAchievement) {
      const updated = await db.updateAchievement(user.id, editingAchievement.id, data)
      setAchievements(achievements.map((a) => (a.id === editingAchievement.id ? updated : a)))
      setEditingAchievement(undefined)
      setShowForm(false)
    }
  }

  const handleDeleteAchievement = async (id: string) => {
    if (confirm("Are you sure you want to delete this achievement?")) {
      await db.deleteAchievement(user.id, id)
      setAchievements(achievements.filter((a) => a.id !== id))
    }
  }

  const handleOpenForm = (achievement?: Achievement) => {
    setEditingAchievement(achievement)
    setShowForm(true)
  }

  const handleCloseForm = () => {
    setShowForm(false)
    setEditingAchievement(undefined)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation user={user} />

      <main className="container-custom py-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
          <div>
            <h1 className="section-title">Your Achievements</h1>
            <p className="section-subtitle">Track all your accomplishments and skills</p>
          </div>
          <button onClick={() => handleOpenForm()} className="btn-primary flex items-center gap-2">
            <Plus size={18} /> Add Achievement
          </button>
        </div>

        <div className="flex flex-wrap gap-2 mb-8 pb-4 border-b border-border">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === "all"
                ? "bg-primary text-white"
                : "bg-surface text-foreground border border-border hover:bg-card"
            }`}
          >
            All ({achievements.length})
          </button>
          {Object.entries(typeLabels).map(([type, label]) => {
            const count = achievements.filter((a) => a.type === type).length
            return (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                  filter === type
                    ? "bg-primary text-white"
                    : "bg-surface text-foreground border border-border hover:bg-card"
                }`}
              >
                {typeIcons[type as keyof typeof typeIcons]}
                {label} ({count})
              </button>
            )
          })}
        </div>

        {/* Achievements Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-primary-light border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-muted">Loading achievements...</p>
            </div>
          </div>
        ) : filteredAchievements.length === 0 ? (
          <div className="text-center py-12">
            <Filter className="w-12 h-12 text-muted mx-auto mb-4 opacity-50" />
            <p className="text-muted text-lg">No achievements found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredAchievements.map((achievement) => (
              <AchievementCard
                key={achievement.id}
                achievement={achievement}
                icon={typeIcons[achievement.type]}
                onEdit={handleOpenForm}
                onDelete={handleDeleteAchievement}
                showActions={true}
              />
            ))}
          </div>
        )}
      </main>

      {showForm && (
        <AchievementForm
          achievement={editingAchievement}
          onSubmit={editingAchievement ? handleEditAchievement : handleAddAchievement}
          onClose={handleCloseForm}
        />
      )}
    </div>
  )
}
