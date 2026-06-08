'use client'

import { useState } from 'react'
import { BiomarkerCard } from '@/components/BiomarkerCard'
import { StatusBadge } from '@/components/StatusBadge'
import { MOCK_BIOMARKER_RESULTS, MOCK_BIOMARKERS, CURRENT_USER_ID } from '@/data/mock'
import { formatNumber, formatDate } from '@/lib/utils'
import { Search, Filter } from 'lucide-react'

export default function BiomarkersPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<string | null>(null)
  const [viewType, setViewType] = useState<'table' | 'cards'>('table')

  const userResults = MOCK_BIOMARKER_RESULTS.filter((r) => r.userId === CURRENT_USER_ID)

  const filtered = userResults.filter((result) => {
    const biomarker = MOCK_BIOMARKERS.find((b) => b.id === result.biomarkerId)
    if (!biomarker) return false

    const matchesSearch = biomarker.nameRu.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = !filterStatus || result.status === filterStatus

    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Биомаркеры</h1>
        <p className="text-gray-600 dark:text-gray-400">Ваши последние результаты и динамика</p>
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-4 items-end">
        {/* Search */}
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">Поиск</label>
          <div className="relative">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Поиск по названию..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        {/* Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">Статус</label>
          <select
            value={filterStatus || ''}
            onChange={(e) => setFilterStatus(e.target.value || null)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary"
          >
            <option value="">Все</option>
            <option value="optimal">Оптимально</option>
            <option value="attention">Внимание</option>
            <option value="risk">Риск</option>
          </select>
        </div>

        {/* View Toggle */}
        <div className="flex gap-2">
          <button
            onClick={() => setViewType('table')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              viewType === 'table'
                ? 'btn-primary'
                : 'btn-secondary'
            }`}
          >
            Таблица
          </button>
          <button
            onClick={() => setViewType('cards')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              viewType === 'cards'
                ? 'btn-primary'
                : 'btn-secondary'
            }`}
          >
            Карточки
          </button>
        </div>
      </div>

      {/* Results Count */}
      <div className="text-sm text-gray-600 dark:text-gray-400">
        Найдено результатов: <strong>{filtered.length}</strong>
      </div>

      {/* Table View */}
      {viewType === 'table' && (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-slate-800 border-b border-gray-200 dark:border-gray-700">
                <tr>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Биомаркер</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Значение</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Референс</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Статус</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Дата</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((result) => {
                  const biomarker = MOCK_BIOMARKERS.find((b) => b.id === result.biomarkerId)
                  if (!biomarker) return null

                  return (
                    <tr
                      key={result.id}
                      className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors"
                    >
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{biomarker.nameRu}</p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">{biomarker.category}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4 font-semibold text-gray-900 dark:text-white">
                        {formatNumber(result.value)} {biomarker.unit}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                        {formatNumber(biomarker.referenceMin)} - {formatNumber(biomarker.referenceMax)}
                      </td>
                      <td className="py-3 px-4">
                        <StatusBadge status={result.status} size="sm" />
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">{formatDate(result.testDate)}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Cards View */}
      {viewType === 'cards' && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((result) => {
            const biomarker = MOCK_BIOMARKERS.find((b) => b.id === result.biomarkerId)
            if (!biomarker) return null

            return (
              <BiomarkerCard key={result.id} biomarker={biomarker} result={result} href={`/dashboard/biomarkers/${result.biomarkerId}`} />
            )
          })}
        </div>
      )}

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400 mb-4">Результатов не найдено</p>
          <button
            onClick={() => {
              setSearchTerm('')
              setFilterStatus(null)
            }}
            className="btn-secondary px-4 py-2 rounded-lg"
          >
            Очистить фильтры
          </button>
        </div>
      )}
    </div>
  )
}
