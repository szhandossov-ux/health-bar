'use client'

import { HealthScore } from '@/components/HealthScore'
import { StatusBadge } from '@/components/StatusBadge'
import { MOCK_HEALTH_SCORES, MOCK_BIOMARKER_RESULTS, MOCK_TEST_ORDERS, CURRENT_USER_ID } from '@/data/mock'
import { MOCK_BIOMARKERS } from '@/data/mock'
import { formatDate, getHealthScoreStatus } from '@/lib/utils'
import Link from 'next/link'
import { TrendingUp, Calendar, CheckCircle2, AlertCircle } from 'lucide-react'

export default function DashboardPage() {
  const healthScore = MOCK_HEALTH_SCORES.find((hs) => hs.userId === CURRENT_USER_ID)
  const testOrder = MOCK_TEST_ORDERS.find((to) => to.userId === CURRENT_USER_ID)

  if (!healthScore) {
    return <div>Данные не найдены</div>
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Ваше здоровье</h1>
        <p className="text-gray-600 dark:text-gray-400">Обзор вашей последней проверки и рекомендации</p>
      </div>

      {/* Health Score Card */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Score */}
        <div className="lg:col-span-1 card bg-gradient-health">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 font-semibold">Health Bar Score</p>
          <div className="flex justify-center">
            <HealthScore score={healthScore.score} size="lg" showTrend={true} />
          </div>
        </div>

        {/* Stats */}
        <div className="lg:col-span-2 space-y-4">
          {/* Test Info */}
          <div className="card">
            <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-4">Последнее тестирование</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Дата</p>
                <p className="font-semibold text-gray-900 dark:text-white">{formatDate(healthScore.lastUpdated)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Статус</p>
                <StatusBadge status={healthScore.status} />
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Тренд</p>
                <p className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <TrendingUp size={16} className="text-optimal" />
                  {healthScore.trend === 'improving' ? 'Улучшается' : healthScore.trend === 'stable' ? 'Стабильно' : 'Снижается'}
                </p>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid md:grid-cols-3 gap-4">
            <div className="card">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Оптимально</p>
              <p className="text-3xl font-bold text-optimal">{healthScore.biomarkersOptimal}</p>
            </div>
            <div className="card">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Требует внимания</p>
              <p className="text-3xl font-bold text-attention">{healthScore.biomarkersAttention}</p>
            </div>
            <div className="card">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Риск</p>
              <p className="text-3xl font-bold text-risk">{healthScore.biomarkersRisk}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Biomarkers Preview */}
        <div className="card">
          <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-4">Ключевые показатели</h3>
          <div className="space-y-3">
            {MOCK_BIOMARKER_RESULTS.slice(0, 5).map((result) => {
              const biomarker = MOCK_BIOMARKERS.find((b) => b.id === result.biomarkerId)
              if (!biomarker) return null
              return (
                <div key={result.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-slate-800 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{biomarker.nameRu}</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      {result.value} {biomarker.unit}
                    </p>
                  </div>
                  <StatusBadge status={result.status} size="sm" />
                </div>
              )
            })}
          </div>
          <Link href="/dashboard/biomarkers" className="text-primary hover:underline text-sm font-semibold mt-4">
            Смотреть все →
          </Link>
        </div>

        {/* Next Steps */}
        <div className="card">
          <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-4">Что дальше?</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-green-50 dark:bg-green-950 rounded-lg">
              <CheckCircle2 size={20} className="text-optimal flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-gray-900 dark:text-white">План действий создан</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">Следуйте рекомендациям врача</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-amber-50 dark:bg-amber-950 rounded-lg">
              <AlertCircle size={20} className="text-attention flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Требуется внимание</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">{healthScore.biomarkersAttention} показателей требуют контроля</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-blue-50 dark:bg-blue-950 rounded-lg">
              <Calendar size={20} className="text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Следующее тестирование</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">Планируется через 3 месяца</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-primary to-cyan-500 rounded-xl p-8 text-white">
        <h3 className="text-2xl font-bold mb-2">Расширьте свой анализ</h3>
        <p className="mb-4 text-white/90">Добавьте специальные панели для углублённого анализа</p>
        <Link href="/dashboard/add-ons" className="inline-block bg-white text-primary px-6 py-2 rounded-lg font-semibold hover:bg-gray-100">
          Смотреть добавления
        </Link>
      </div>
    </div>
  )
}
