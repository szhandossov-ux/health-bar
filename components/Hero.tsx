'use client'

import Link from 'next/link'
import { HealthScore } from './HealthScore'
import { ArrowRight } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-20 pb-32">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 dark:bg-blue-950 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-100 dark:bg-cyan-950 rounded-full blur-3xl opacity-20"></div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
                Ваше здоровье в одном месте
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Health Bar — это персональная платформа, которая помогает вам понять, как ваш организм работает.
                Отслеживайте биомаркеры, получайте персональные рекомендации и живите дольше.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/signup"
                className="btn-primary px-8 py-4 rounded-xl text-lg font-semibold flex items-center justify-center gap-2 w-full sm:w-auto"
              >
                Начать бесплатно
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/how-it-works"
                className="btn-outline px-8 py-4 rounded-xl text-lg font-semibold w-full sm:w-auto text-center"
              >
                Как это работает
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-gray-200 dark:border-gray-800">
              <div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white">150+</div>
                <p className="text-sm text-gray-600 dark:text-gray-400">биомаркеров</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white">3 города</div>
                <p className="text-sm text-gray-600 dark:text-gray-400">лабораторий</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white">24/7</div>
                <p className="text-sm text-gray-600 dark:text-gray-400">поддержка</p>
              </div>
            </div>
          </div>

          {/* Right: Health Score Preview */}
          <div className="relative">
            <div className="bg-gradient-health border border-green-200 dark:border-green-800 rounded-3xl p-12 card">
              <div className="text-center space-y-8">
                <div>
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-4">Ваша здоровая шкала</p>
                  <HealthScore score={78} size="lg" />
                </div>

                <div className="space-y-4 text-left">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Оптимально</span>
                    <span className="font-semibold text-gray-900 dark:text-white">38</span>
                  </div>
                  <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div className="h-full w-3/4 bg-optimal rounded-full"></div>
                  </div>

                  <div className="flex items-center justify-between pt-4">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Внимание</span>
                    <span className="font-semibold text-gray-900 dark:text-white">12</span>
                  </div>
                  <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div className="h-full w-1/4 bg-attention rounded-full"></div>
                  </div>
                </div>

                <button className="btn-primary w-full py-3 rounded-lg font-semibold">Посмотреть полный отчёт</button>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-cyan-400/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
