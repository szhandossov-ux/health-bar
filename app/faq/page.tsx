'use client'

import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { FAQAccordion } from '@/components/FAQAccordion'
import { MOCK_FAQ } from '@/data/mock-results'

export default function FAQPage() {
  return (
    <>
      <Navbar />

      {/* Header */}
      <section className="pt-20 pb-12 bg-gray-50 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">Часто задаваемые вопросы</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">Ответы на самые популярные вопросы</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FAQAccordion items={MOCK_FAQ} />
        </div>
      </section>

      {/* Support Section */}
      <section className="py-20 bg-gray-50 dark:bg-slate-900">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Не нашли ответ?</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Свяжитесь с нашей командой поддержки. Мы готовы помочь!
          </p>
          <a
            href="mailto:hello@healthbar.kz"
            className="inline-block btn-primary px-8 py-4 rounded-lg font-semibold"
          >
            Написать нам
          </a>
        </div>
      </section>

      <Footer />
    </>
  )
}
