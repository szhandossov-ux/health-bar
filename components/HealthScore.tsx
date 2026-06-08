'use client'

import { getHealthScoreColor, getHealthScoreBg, getHealthScoreStatus } from '@/lib/utils'
import { TrendingUp, TrendingDown, Activity } from 'lucide-react'

interface HealthScoreProps {
  score: number
  trend?: 'improving' | 'stable' | 'declining'
  size?: 'sm' | 'md' | 'lg'
  showTrend?: boolean
}

export function HealthScore({ score = 75, trend = 'stable', size = 'md', showTrend = true }: HealthScoreProps) {
  const status = getHealthScoreStatus(score)
  const textColor = getHealthScoreColor(score)
  const bgColor = getHealthScoreBg(score)

  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-32 h-32',
  }

  const textSizes = {
    sm: 'text-2xl',
    md: 'text-4xl',
    lg: 'text-6xl',
  }

  const circumference = 2 * Math.PI * 45
  const strokeDashoffset = circumference - (score / 100) * circumference

  return (
    <div className={`flex flex-col items-center justify-center`}>
      {/* SVG Circle */}
      <div className={`relative ${sizeClasses[size]}`}>
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
          {/* Background circle */}
          <circle cx="60" cy="60" r="45" fill="none" stroke="currentColor" strokeWidth="8" className="text-gray-200 dark:text-gray-700" />

          {/* Progress circle */}
          <circle
            cx="60"
            cy="60"
            r="45"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className={`transition-all duration-1000 ${textColor}`}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </svg>

        {/* Center content */}
        <div className={`absolute inset-0 flex flex-col items-center justify-center`}>
          <div className={`${textSizes[size]} ${textColor} font-bold`}>{score}</div>
          <div className="text-xs text-gray-600 dark:text-gray-400">из 100</div>
        </div>
      </div>

      {/* Status and Trend */}
      <div className="mt-4 text-center">
        <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${bgColor}`}>
          <Activity size={14} />
          {status === 'optimal' && 'Оптимально'}
          {status === 'attention' && 'Внимание'}
          {status === 'risk' && 'Риск'}
        </div>

        {showTrend && (
          <div className="mt-2 flex items-center justify-center gap-1 text-xs text-gray-600 dark:text-gray-400">
            {trend === 'improving' && (
              <>
                <TrendingUp size={14} className="text-green-600" />
                <span>Улучшается</span>
              </>
            )}
            {trend === 'stable' && <span>Стабильно</span>}
            {trend === 'declining' && (
              <>
                <TrendingDown size={14} className="text-red-600" />
                <span>Снижается</span>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
