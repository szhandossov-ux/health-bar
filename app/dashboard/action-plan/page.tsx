'use client'

import { MOCK_ACTION_PLANS, CURRENT_USER_ID } from '@/data/mock'
import { formatDate } from '@/lib/utils'
import { CheckCircle2, AlertCircle, Lightbulb } from 'lucide-react'

export default function ActionPlanPage() {
  const plans = MOCK_ACTION_PLANS.filter((p) => p.userId === CURRENT_USER_ID)

  const categories = {
    nutrition: { icon: '🍽️', label: 'Питание', color: 'text-orange-600' },
    sleep: { icon: '😴', label: 'Сон', color: 'text-blue-600' },
    exercise: { icon: '🏃', label: 'Тренировки', color: 'text-green-600' },
    supplements: { icon: '💊', label: 'Добавки', color: 'text-purple-600' },
    medical: { icon: '👨‍⚕️', label: 'Медицинское', color: 'text-red-600' },
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Персональный план</h1>
        <p className="text-gray-600 dark:text-gray-400">Рекомендации врача для улучшения вашего здоровья</p>
      </div>

      {/* Priority */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="card">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Высокий приоритет</p>
          <p className="text-3xl font-bold text-red-600">{plans.filter((p) => p.priority === 'high').length}</p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Средний приоритет</p>
          <p className="text-3xl font-bold text-amber-600">{plans.filter((p) => p.priority === 'medium').length}</p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Выполнено</p>
          <p className="text-3xl font-bold text-optimal">{plans.filter((p) => p.completed).length}</p>
        </div>
      </div>

      {/* Plans by Category */}
      {Object.entries(categories).map(([catKey, catInfo]) => {
        const categoryPlans = plans.filter((p) => p.category === catKey)
        if (categoryPlans.length === 0) return null

        return (
          <div key={catKey} className="space-y-3">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <span className="text-2xl">{catInfo.icon}</span>
              {catInfo.label}
            </h2>

            {categoryPlans.map((plan) => (
              <div key={plan.id} className="card flex items-start gap-4">
                <input
                  type="checkbox"
                  checked={plan.completed}
                  className="mt-1 w-5 h-5 accent-optimal"
                  disabled
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h3 className={`font-semibold text-gray-900 dark:text-white ${plan.completed ? 'line-through opacity-60' : ''}`}>
                      {plan.title}
                    </h3>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        plan.priority === 'high'
                          ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                          : plan.priority === 'medium'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200'
                            : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                      }`}
                    >
                      {plan.priority === 'high' ? 'Срочно' : plan.priority === 'medium' ? 'Важно' : 'Низкий'}
                    </span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mb-3">{plan.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-600 dark:text-gray-400">
                      Срок: {formatDate(plan.dueDate)}
                    </span>
                    {plan.completed && <CheckCircle2 size={16} className="text-optimal" />}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      })}

      {/* Tips */}
      <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-xl p-6">
        <div className="flex gap-3">
          <Lightbulb className="text-blue-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Совет</h3>
            <p className="text-blue-800 dark:text-blue-200">
              Сосредоточьтесь сначала на элементами с высоким приоритетом. Даже небольшие изменения в образе жизни могут привести к
              значительному улучшению здоровья за несколько недель.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
