'use client'

import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { BiomarkerCard } from '@/components/BiomarkerCard'
import { MOCK_BIOMARKERS } from '@/data/mock'
import { useState } from 'react'

export default function BiomarkersPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const categories = [
    { id: 'all', label: 'Все' },
    { id: 'cardiovascular', label: 'Сердце и сосуды' },
    { id: 'metabolism', label: 'Метаболизм' },
    { id: 'glucose', label: 'Глюкоза и инсулин' },
    { id: 'liver', label: 'Печень' },
    { id: 'kidney', label: 'Почки' },
    { id: 'thyroid', label: 'Щитовидная железа' },
    { id: 'inflammation', label: 'Воспаление' },
    { id: 'vitamins', label: 'Витамины' },
    { id: 'iron', label: 'Железо' },
  ]

  const filteredBiomarkers = selectedCategory && selectedCategory !== 'all'
    ? MOCK_BIOMARKERS.filter((b) => b.category === selectedCategory)
    : MOCK_BIOMARKERS

  return (
    <>
      <Navbar />

      {/* Header */}
      <section className="pt-20 pb-12 bg-gray-50 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">Биомаркеры</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            {MOCK_BIOMARKERS.length}+ биомаркеров для полной картины вашего здоровья
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-12 bg-gray-50 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id === 'all' ? null : cat.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  (!selectedCategory && cat.id === 'all') || selectedCategory === cat.id
                    ? 'btn-primary'
                    : 'btn-secondary'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Biomarkers Grid */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBiomarkers.map((biomarker) => (
              <BiomarkerCard key={biomarker.id} biomarker={biomarker} href={`/biomarkers/${biomarker.id}`} />
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-20 bg-gray-50 dark:bg-slate-900">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">Что это означает?</h2>

          <div className="space-y-6">
            <div className="card">
              <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-2">Оптимально</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Показатель находится в идеальном диапазоне для вашего здоровья и долголетия
              </p>
            </div>

            <div className="card">
              <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-2">Внимание</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Показатель выше нормы или требует внимания. Рекомендуется обсудить с врачом
              </p>
            </div>

            <div className="card">
              <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-2">Риск</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Показатель ниже оптимума и может указывать на проблему. Нужна консультация врача
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
