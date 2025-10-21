"use client"

import { useState, useEffect } from "react"
import { type User, type Achievement, db } from "@/lib/db"
import AchievementCard from "./achievement-card"
import { ArrowRight, Zap, Award, BookOpen, Code } from "lucide-react"
import Link from "next/link"

interface DashboardProps {
  user: User
}

export default function Dashboard({ user }: DashboardProps) {
  const [achievements, setAchievements] = useState<Achievement[]>([])
  const [stats, setStats] = useState({ total: 0, verified: 0, skills: 0 })

  useEffect(() => {
    const loadData = async () => {
      const data = await db.getAchievements(user.id)
      setAchievements(data)

      const verified = data.filter((a) => a.verified).length
      const allSkills = new Set(data.flatMap((a) => a.skills))

      setStats({
        total: data.length,
        verified,
        skills: allSkills.size,
      })
    }

    loadData()
  }, [user.id])

  const typeIcons = {
    internship: <Zap className="w-5 h-5" />,
    course: <BookOpen className="w-5 h-5" />,
    project: <Code className="w-5 h-5" />,
    hackathon: <Award className="w-5 h-5" />,
  }

  return (
    <main className="container-custom py-12">
      {/* Hero Section */}
      <div className="mb-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
          <div>
            <h1 className="section-title">Welcome back, {user.name.split(" ")[0]}!</h1>
            <p className="section-subtitle">Your professional journey at a glance</p>
          </div>
          <Link href="/resume" className="btn-primary flex items-center gap-2 whitespace-nowrap">
            View Resume <ArrowRight size={18} />
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted font-medium">Total Achievements</p>
                <p className="text-3xl font-bold text-foreground mt-2">{stats.total}</p>
              </div>
              <div className="w-12 h-12 bg-primary-light rounded-lg flex items-center justify-center">
                <Award className="w-6 h-6 text-primary" />
              </div>
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted font-medium">Verified</p>
                <p className="text-3xl font-bold text-foreground mt-2">{stats.verified}</p>
              </div>
              <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-success" />
              </div>
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted font-medium">Skills Gained</p>
                <p className="text-3xl font-bold text-foreground mt-2">{stats.skills}</p>
              </div>
              <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                <Code className="w-6 h-6 text-warning" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Achievements */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Recent Achievements</h2>
            <p className="text-sm text-muted mt-1">Your latest accomplishments</p>
          </div>
          <Link
            href="/achievements"
            className="text-primary hover:text-primary-dark font-medium flex items-center gap-2"
          >
            View All <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.slice(0, 4).map((achievement) => (
            <AchievementCard key={achievement.id} achievement={achievement} icon={typeIcons[achievement.type]} />
          ))}
        </div>
      </div>
    </main>
  )
}
