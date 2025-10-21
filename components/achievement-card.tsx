"use client"

import type { Achievement } from "@/lib/db"
import { CheckCircle2, Calendar, Edit2, Trash2 } from "lucide-react"
import type { ReactNode } from "react"

interface AchievementCardProps {
  achievement: Achievement
  icon: ReactNode
  onEdit?: (achievement: Achievement) => void
  onDelete?: (id: string) => void
  showActions?: boolean
}

export default function AchievementCard({
  achievement,
  icon,
  onEdit,
  onDelete,
  showActions = false,
}: AchievementCardProps) {
  const formatDate = (dateStr: string) => {
    const [year, month] = dateStr.split("-")
    const date = new Date(Number.parseInt(year), Number.parseInt(month) - 1)
    return date.toLocaleDateString("en-US", { month: "short", year: "numeric" })
  }

  return (
    <div className="card p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-primary-light rounded-lg flex items-center justify-center flex-shrink-0">
          <div className="text-primary">{icon}</div>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-semibold text-foreground text-lg">{achievement.title}</h3>
              <p className="text-sm text-muted">{achievement.organization}</p>
            </div>
            {achievement.verified && <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 mt-1" />}
          </div>

          <p className="text-sm text-muted mt-2 line-clamp-2">{achievement.description}</p>

          <div className="flex items-center gap-2 mt-3 text-xs text-muted">
            <Calendar size={14} />
            <span>
              {formatDate(achievement.startDate)} - {formatDate(achievement.endDate)}
            </span>
          </div>

          <div className="flex flex-wrap gap-2 mt-3">
            {achievement.skills.slice(0, 3).map((skill) => (
              <span
                key={skill}
                className="inline-block px-2 py-1 bg-primary-light text-primary text-xs font-medium rounded"
              >
                {skill}
              </span>
            ))}
            {achievement.skills.length > 3 && (
              <span className="inline-block px-2 py-1 bg-surface text-muted text-xs font-medium rounded">
                +{achievement.skills.length - 3}
              </span>
            )}
          </div>

          {showActions && (onEdit || onDelete) && (
            <div className="flex gap-2 mt-4 pt-4 border-t border-border">
              {onEdit && (
                <button
                  onClick={() => onEdit(achievement)}
                  className="flex items-center gap-2 px-3 py-1 text-sm font-medium text-primary hover:bg-primary-light rounded transition-colors"
                >
                  <Edit2 size={16} /> Edit
                </button>
              )}
              {onDelete && (
                <button
                  onClick={() => onDelete(achievement.id)}
                  className="flex items-center gap-2 px-3 py-1 text-sm font-medium text-error hover:bg-red-50 rounded transition-colors"
                >
                  <Trash2 size={16} /> Delete
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
