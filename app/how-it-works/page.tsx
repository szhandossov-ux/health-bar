'use client'

import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import Link from 'next/link'
import { CheckCircle2 } from 'lucide-react'

export default function HowItWorksPage() {
  const steps = [
    {
      number: 1,
      title: 'Выберите тариф',
      description: 'Выберите один из трёх тарифов в зависимости от ваших потребностей',
      details: [
        'Essential - базовый пакет для новичков',
        'Advanced - с врачебной проверкой',
        'Executive - премиум с семейным профилем',
      ],
    },
    {
      number: 2,
      title: 'Оплатите подписку',
      description: 'Безопасная оплата через Kaspi Pay, Halyk или Freedom Pay',
      details: [
        'Шифрованное соединение',
        'Мгновенная активация',
        'Гарантия возврата',
      ],
    },
    {
      number: 3,
      title: 'Запишитесь в лабораторию',
      description: 'Выберите ближайшую партнёрскую лабораторию в вашем городе',
      details: [
        'Лаборатории в Астане, Алматы, Шымкенте',
        'Гибкое расписание',
        'Удобное место расположения',
      ],
    },
    {
      number: 4,
      title: 'Сдайте анализы',
      description: 'Приходите в назначенное время и сдайте анализы',
      details: [
        'Простой процесс',
        'Опытные медсёстры',
        'Быстро и безболезненно',
      ],
    },
    {
      number: 5,
      title: 'Получите результаты',
      description: 'Результаты появятся в вашем личном кабинете за 3-5 дней',
      details: [
        'Персональная расшифровка',
        'Визуальные графики',
        'Понятное объяснение',
      ],
    },
    {
      number: 6,
      title: 'Врач проверит результаты',
      description: 'Наш врач проверит все показатели и даст рекомендации',
      details: [
        'Детальный анализ',
        'Персональные советы',
        'Ответы на вопросы',
      ],
    },
    {
      number: 7,
      title: 'Действуйте по плану',
      description: 'Получите конкретный план действий для улучшения здоровья',
      details: [
        'Рекомендации по питанию',
        'Советы по сну и тренировкам',
        'Список добавок',
      ],
    },
  ]

  return (
    <>
      <Navbar />

      {/* Header */}
      <section className="pt-20 pb-12 bg-gray-50 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">Как это работает</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">7 простых шагов к лучшему здоровью</p>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {steps.map((step, idx) => (
            <div key={step.number} className="mb-12 flex gap-8">
              {/* Left: Number */}
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary text-white font-bold text-2xl">
                  {step.number}
                </div>
                {idx < steps.length - 1 && (
                  <div className="w-1 h-24 bg-gradient-to-b from-primary to-transparent ml-8 mt-2"></div>
                )}
              </div>

              {/* Right: Content */}
              <div className="flex-1 pt-2 pb-12 border-b border-gray-200 dark:border-gray-800">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{step.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">{step.description}</p>

                <div className="space-y-3">
                  {step.details.map((detail, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 size={20} className="text-optimal flex-shrink-0 mt-0.5" />
                      <p className="text-gray-600 dark:text-gray-400">{detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gray-50 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-12 text-center">Временная шкала</h2>

          <div className="grid md:grid-cols-4 gap-4">
            {[
              { label: 'День 0', detail: 'Оплата' },
              { label: 'День 1-2', detail: 'Запись в лабораторию' },
              { label: 'День 3-7', detail: 'Сдача анализов' },
              { label: 'День 8-12', detail: 'Результаты' },
              { label: 'День 13-14', detail: 'Врачебная проверка' },
              { label: 'День 15', detail: 'Личный план' },
              { label: 'День 16+', detail: 'Действуйте' },
            ].map((item, idx) => (
              <div key={idx} className="card text-center">
                <div className="text-sm font-semibold text-primary mb-2">{item.label}</div>
                <p className="text-gray-600 dark:text-gray-400">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-12 text-center">Часто задаваемые вопросы</h2>

          <div className="space-y-6">
            {[
              {
                q: 'Сколько стоит первое тестирование?',
                a: 'Стоимость зависит от выбранного тарифа. Essential стоит 99,000 ₸, Advanced 149,000 ₸, Executive 249,000 ₸ в год.',
              },
              {
                q: 'Как часто я могу сдавать анализы?',
                a: 'В зависимости от тарифа: Essential - 1 раз в год, Advanced и Executive - 2 раза в год.',
              },
              {
                q: 'Где находятся лаборатории?',
                a: 'Мы работаем с партнёрскими лабораториями в Астане, Алматы и Шымкенте. При расширении добавим больше городов.',
              },
              {
                q: 'Что если я не смогу придти в назначенный день?',
                a: 'Вы можете изменить дату прямо в приложении или связаться с нашей поддержкой.',
              },
              {
                q: 'Что делать если результат плохой?',
                a: 'Врач свяжется с вами, объяснит результаты и даст рекомендации. Для срочных случаев рекомендуем обратиться к врачу',
              },
            ].map((item, idx) => (
              <div key={idx} className="card">
                <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-2">{item.q}</h3>
                <p className="text-gray-600 dark:text-gray-400">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-cyan-500">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Готовы начать?</h2>
          <p className="text-lg text-white/90 mb-8">Первое тестирование - это инвестиция в ваше здоровье</p>
          <Link href="/signup" className="inline-block bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100">
            Начать сейчас
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}
