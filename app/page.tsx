'use client'

import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { Hero } from '@/components/Hero'
import { PricingCard } from '@/components/PricingCard'
import { BiomarkerCard } from '@/components/BiomarkerCard'
import { FAQAccordion } from '@/components/FAQAccordion'
import { MOCK_PRICING_PLANS, MOCK_BIOMARKERS } from '@/data/mock'
import { MOCK_FAQ } from '@/data/mock-results'
import Link from 'next/link'
import { CheckCircle2, Users, TrendingUp, Shield, Zap, BarChart3 } from 'lucide-react'

export default function Home() {
  const selectedBiomarkers = MOCK_BIOMARKERS.slice(0, 6)

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Problems Section */}
      <section className="py-20 bg-gray-50 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Проблемы обычных чекапов</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">Вы хотите понять, как работает ваше тело</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="card">
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </div>
              <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">Результаты без объяснений</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Вы получаете числа, но не понимаете, что они означают и что с ними делать
              </p>
            </div>

            <div className="card">
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </div>
              <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">Фрагментированные данные</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Ваши анализы разбросаны по разным больницам и клиникам
              </p>
            </div>

            <div className="card">
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </div>
              <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">Нет действий</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Врач говорит "всё норм", но вы не знаете, как улучшить своё здоровье
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Health Bar решает это</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">Полностью новый подход к вашему здоровью</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="card">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle2 size={24} className="text-green-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">Ясные объяснения</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Каждый показатель объяснён. Вы понимаете, что происходит с вашим телом
              </p>
            </div>

            <div className="card">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-4">
                <Users size={24} className="text-green-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">Врачебная проверка</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Врач проверяет ваши результаты и даёт персональные рекомендации
              </p>
            </div>

            <div className="card">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp size={24} className="text-green-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">Личный план</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Получайте конкретные действия: питание, сон, тренировки, добавки
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gray-50 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Как это работает</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">7 простых шагов к здоровью</p>
          </div>

          <div className="grid md:grid-cols-7 gap-4 mb-8">
            {[
              { step: 1, title: 'Выбрать', description: 'тариф' },
              { step: 2, title: 'Оплатить', description: 'подписку' },
              { step: 3, title: 'Записаться', description: 'в лабораторию' },
              { step: 4, title: 'Сдать', description: 'анализы' },
              { step: 5, title: 'Получить', description: 'результаты' },
              { step: 6, title: 'Врач', description: 'проверит' },
              { step: 7, title: 'Действовать', description: 'по плану' },
            ].map((item, idx) => (
              <div key={idx} className="card text-center">
                <div className="text-3xl font-bold text-primary mb-2">{item.step}</div>
                <p className="font-semibold text-gray-900 dark:text-white">{item.title}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/how-it-works" className="btn-primary px-8 py-4 rounded-lg font-semibold inline-block">
              Подробнее
            </Link>
          </div>
        </div>
      </section>

      {/* Biomarkers Section */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Что мы проверяем</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">150+ биомаркеров для полной картины</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {selectedBiomarkers.map((marker) => (
              <BiomarkerCard key={marker.id} biomarker={marker} />
            ))}
          </div>

          <div className="text-center">
            <Link href="/biomarkers" className="btn-primary px-8 py-4 rounded-lg font-semibold inline-block">
              Смотреть все биомаркеры
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Преимущества членства</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: 'Безопасность данных',
                description: 'Банковский уровень шифрования. Ваши медицинские данные - полностью конфиденциальны',
              },
              {
                icon: Zap,
                title: 'Быстрые результаты',
                description: 'Результаты через 3-5 дней. Врачебная проверка через 1-2 дня',
              },
              {
                icon: BarChart3,
                title: 'Динамика показателей',
                description: 'Видите тренд каждого показателя. Отслеживайте прогресс',
              },
            ].map((benefit, idx) => {
              const Icon = benefit.icon
              return (
                <div key={idx} className="card text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon size={32} className="text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">{benefit.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{benefit.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Тарифы</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">Выберите план, который подходит вам</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {MOCK_PRICING_PLANS.map((plan, idx) => (
              <PricingCard key={plan.id} plan={plan} featured={idx === 1} />
            ))}
          </div>

          <div className="text-center">
            <Link href="/pricing" className="text-primary hover:text-primary/80 font-semibold">
              Сравнить все функции →
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50 dark:bg-slate-900">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Часто задаваемые вопросы</h2>
          </div>

          <FAQAccordion items={MOCK_FAQ.slice(0, 6)} />

          <div className="text-center mt-12">
            <Link href="/faq" className="text-primary hover:text-primary/80 font-semibold">
              Смотреть все вопросы →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-cyan-500">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Готовы начать?</h2>
          <p className="text-lg text-white/90 mb-8">
            Присоединяйтесь к сотням людей, которые уже контролируют своё здоровье
          </p>
          <Link
            href="/signup"
            className="inline-block bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Начать бесплатно
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}
