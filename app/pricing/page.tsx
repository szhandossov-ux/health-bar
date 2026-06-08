'use client'

import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { PricingCard } from '@/components/PricingCard'
import { MOCK_PRICING_PLANS, MOCK_ADDONS } from '@/data/mock'
import { formatPrice } from '@/lib/utils'
import Link from 'next/link'
import { Check } from 'lucide-react'

export default function PricingPage() {
  return (
    <>
      <Navbar />

      {/* Header */}
      <section className="pt-20 pb-12 bg-gray-50 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">Прозрачное ценообразование</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">Нет скрытых платежей. Отмените в любой момент</p>
        </div>
      </section>

      {/* Main Pricing */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {MOCK_PRICING_PLANS.map((plan, idx) => (
              <PricingCard key={plan.id} plan={plan} featured={idx === 1} />
            ))}
          </div>

          {/* Comparison Table */}
          <div className="mt-20">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">Сравнение функций</h2>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-800">
                    <th className="text-left py-4 px-4 font-semibold text-gray-900 dark:text-white">Функция</th>
                    <th className="text-center py-4 px-4 font-semibold text-gray-900 dark:text-white">Essential</th>
                    <th className="text-center py-4 px-4 font-semibold text-gray-900 dark:text-white">Advanced</th>
                    <th className="text-center py-4 px-4 font-semibold text-gray-900 dark:text-white">Executive</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { feature: 'Биомаркеры', essential: '50+', advanced: '100+', executive: '150+' },
                    { feature: 'Тестирования в год', essential: '1', advanced: '2', executive: '2' },
                    {
                      feature: 'Личный кабинет',
                      essential: <Check className="mx-auto" />,
                      advanced: <Check className="mx-auto" />,
                      executive: <Check className="mx-auto" />,
                    },
                    {
                      feature: 'Врачебная проверка',
                      essential: false,
                      advanced: <Check className="mx-auto" />,
                      executive: <Check className="mx-auto" />,
                    },
                    {
                      feature: 'Персональный план',
                      essential: false,
                      advanced: <Check className="mx-auto" />,
                      executive: <Check className="mx-auto" />,
                    },
                    {
                      feature: 'Динамика показателей',
                      essential: false,
                      advanced: <Check className="mx-auto" />,
                      executive: <Check className="mx-auto" />,
                    },
                    {
                      feature: 'Семейный профиль',
                      essential: false,
                      advanced: false,
                      executive: <Check className="mx-auto" />,
                    },
                    {
                      feature: 'Приоритетная поддержка',
                      essential: false,
                      advanced: false,
                      executive: <Check className="mx-auto" />,
                    },
                    {
                      feature: 'Add-ons со скидкой',
                      essential: false,
                      advanced: false,
                      executive: <Check className="mx-auto" />,
                    },
                  ].map((row, idx) => (
                    <tr key={idx} className="border-b border-gray-200 dark:border-gray-800">
                      <td className="py-4 px-4 text-gray-900 dark:text-white">{row.feature}</td>
                      <td className="text-center py-4 px-4">
                        {row.essential === true ? <Check className="mx-auto text-optimal" /> : row.essential || '—'}
                      </td>
                      <td className="text-center py-4 px-4">
                        {row.advanced === true ? <Check className="mx-auto text-optimal" /> : row.advanced || '—'}
                      </td>
                      <td className="text-center py-4 px-4">
                        {row.executive === true ? <Check className="mx-auto text-optimal" /> : row.executive || '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Add-ons Section */}
      <section className="py-20 bg-gray-50 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">Дополнительные услуги</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MOCK_ADDONS.map((addon) => (
              <div key={addon.id} className="card">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{addon.nameRu}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{addon.description}</p>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">От</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatPrice(addon.priceKzt)}</p>
                  </div>
                  <button className="btn-primary px-4 py-2 rounded-lg text-sm">Добавить</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">Вопросы о ценах</h2>

          <div className="space-y-6">
            {[
              {
                q: 'Какие форм ы оплаты вы принимаете?',
                a: 'Мы принимаем платёж через Kaspi Pay, Halyk Bank, и Freedom Pay. Также доступна оплата по карте.',
              },
              {
                q: 'Могу ли я изменить тариф?',
                a: 'Да, вы можете обновить или понизить тариф в любое время. Изменение вступит в силу при следующем платеже.',
              },
              {
                q: 'Есть ли пробный период?',
                a: 'На данный момент пробного периода нет, но вы можете отменить подписку после первого платежа.',
              },
              {
                q: 'Что если я захочу отменить?',
                a: 'Отмену можно сделать в личном кабинете в один клик. Ваши данные останутся с вами.',
              },
            ].map((item, idx) => (
              <div key={idx} className="card">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{item.q}</h3>
                <p className="text-gray-600 dark:text-gray-400">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-cyan-500">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Выберите свой план</h2>
          <p className="text-lg text-white/90 mb-8">Начните контролировать своё здоровье сегодня</p>
          <Link href="/signup" className="inline-block bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100">
            Начать бесплатно
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}
