'use client'

import { MOCK_ADDONS } from '@/data/mock'
import { formatPrice } from '@/lib/utils'
import Link from 'next/link'
import { ShoppingCart, Check } from 'lucide-react'

export default function AddOnsPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Дополнительные услуги</h1>
        <p className="text-gray-600 dark:text-gray-400">Расширьте ваш анализ специальными панелями</p>
      </div>

      {/* Info */}
      <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-xl p-6">
        <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Что это?</h3>
        <p className="text-blue-800 dark:text-blue-200">
          Add-ons - это дополнительные специализированные анализы, которые дополняют вашу основную подписку. Вы можете добавить их в любой момент.
        </p>
      </div>

      {/* Add-ons Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {MOCK_ADDONS.map((addon) => (
          <div key={addon.id} className="card flex flex-col">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{addon.nameRu}</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm flex-1 mb-4">{addon.description}</p>

            <div className="space-y-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Цена</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatPrice(addon.priceKzt)}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Показателей</p>
                  <p className="text-xl font-semibold text-primary">{addon.biomarkersIncluded}</p>
                </div>
              </div>

              <button className="w-full btn-primary py-3 rounded-lg font-semibold flex items-center justify-center gap-2">
                <ShoppingCart size={20} />
                Добавить в корзину
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-8">
        {[
          {
            title: 'Генетический анализ',
            description: 'Узнайте о генетической предрасположенности к различным заболеваниям',
          },
          {
            title: 'Спортивная панель',
            description: 'Оптимизируйте тренировки с помощью анализа спортивных маркеров',
          },
          {
            title: 'Longevity анализ',
            description: 'Расширенный анализ биомаркеров долголетия и возраста',
          },
        ].map((feature, idx) => (
          <div key={idx} className="card">
            <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-2 flex items-center gap-2">
              <Check size={20} className="text-optimal" />
              {feature.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-r from-primary to-cyan-500 rounded-xl p-8 text-white">
        <h3 className="text-2xl font-bold mb-2">Хотите узнать больше?</h3>
        <p className="mb-4 text-white/90">Свяжитесь с нашей командой для консультации</p>
        <a href="mailto:hello@healthbar.kz" className="inline-block bg-white text-primary px-6 py-2 rounded-lg font-semibold hover:bg-gray-100">
          Написать нам
        </a>
      </div>
    </div>
  )
}
