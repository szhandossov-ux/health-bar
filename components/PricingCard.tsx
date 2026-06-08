import Link from 'next/link'
import { formatPrice } from '@/lib/utils'
import { Check } from 'lucide-react'
import type { PricingPlan } from '@/types'

interface PricingCardProps {
  plan: PricingPlan
  featured?: boolean
}

export function PricingCard({ plan, featured = false }: PricingCardProps) {
  return (
    <div
      className={`relative rounded-xl border transition-all ${
        featured
          ? 'border-primary bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950 dark:to-cyan-950 ring-2 ring-primary shadow-xl scale-105'
          : 'border-gray-200 dark:border-gray-800 bg-white dark:bg-slate-900'
      } p-8`}
    >
      {featured && (
        <div className="absolute top-0 left-0 right-0 flex justify-center">
          <span className="px-4 py-1 text-xs font-semibold text-white bg-primary rounded-b-lg">ПОПУЛЯРНЫЙ</span>
        </div>
      )}

      <div className="pt-4">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{plan.nameRu}</h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-6">{plan.description}</p>

        <div className="mb-6">
          <span className="text-4xl font-bold text-gray-900 dark:text-white">{formatPrice(plan.priceKzt)}</span>
          <span className="text-gray-600 dark:text-gray-400 text-sm ml-2">/год</span>
        </div>

        <button
          className={`w-full py-3 rounded-lg font-semibold transition-colors mb-8 ${
            featured
              ? 'btn-primary'
              : 'border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-slate-800'
          }`}
        >
          Выбрать тариф
        </button>

        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <Check size={20} className="text-optimal flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">{plan.biomarkersIncluded}+ биомаркеров</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Полный анализ здоровья</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Check size={20} className="text-optimal flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">
                {plan.testsPerYear}
                {plan.testsPerYear === 1 ? ' тестирование' : ' тестирования'} в год
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Регулярный мониторинг</p>
            </div>
          </div>

          {plan.features.map((feature, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <Check size={20} className="text-optimal flex-shrink-0 mt-0.5" />
              <p className="text-sm text-gray-700 dark:text-gray-300">{feature}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
