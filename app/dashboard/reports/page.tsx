'use client'

import { MOCK_TEST_ORDERS, CURRENT_USER_ID } from '@/data/mock'
import { formatDate, formatPrice, getStatusText } from '@/lib/utils'
import { Download, Eye, Share2 } from 'lucide-react'

export default function ReportsPage() {
  const orders = MOCK_TEST_ORDERS.filter((o) => o.userId === CURRENT_USER_ID && o.status === 'completed')

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Отчёты</h1>
        <p className="text-gray-600 dark:text-gray-400">Ваши PDF-отчёты и экспорт данных</p>
      </div>

      {/* Reports List */}
      {orders.length > 0 ? (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="card">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg text-gray-900 dark:text-white">
                    Отчёт от {formatDate(order.resultDate || order.createdAt)}
                  </h3>
                  <div className="grid md:grid-cols-3 gap-4 mt-3 text-sm">
                    <div>
                      <p className="text-gray-600 dark:text-gray-400">Тариф</p>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {order.membershipTier === 'essential' ? 'Essential' : order.membershipTier === 'advanced' ? 'Advanced' : 'Executive'}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-600 dark:text-gray-400">Статус</p>
                      <p className="font-semibold text-gray-900 dark:text-white">{getStatusText(order.status)}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 dark:text-gray-400">Стоимость</p>
                      <p className="font-semibold text-gray-900 dark:text-white">{formatPrice(order.price)}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <button className="flex items-center gap-2 px-4 py-2 btn-primary rounded-lg text-sm">
                    <Download size={16} />
                    PDF
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 btn-secondary rounded-lg text-sm">
                    <Eye size={16} />
                    Смотреть
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 btn-secondary rounded-lg text-sm">
                    <Share2 size={16} />
                    Поделиться
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card text-center py-12">
          <p className="text-gray-600 dark:text-gray-400 mb-4">Нет завершённых тестирований</p>
          <p className="text-sm text-gray-500 dark:text-gray-500">
            Когда вы сдадите первый анализ, отчёт появится здесь
          </p>
        </div>
      )}

      {/* Export Data */}
      <div className="card">
        <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-4">Экспорт данных</h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          Загрузите все ваши медицинские данные в удобном формате
        </p>
        <div className="flex flex-wrap gap-2">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800">
            <Download size={16} />
            JSON
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800">
            <Download size={16} />
            CSV
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800">
            <Download size={16} />
            PDF
          </button>
        </div>
      </div>

      {/* Privacy */}
      <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-xl p-6">
        <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Ваши данные защищены</h3>
        <p className="text-blue-800 dark:text-blue-200 text-sm">
          Все ваши медицинские данные зашифрованы и находятся под вашим контролем. Вы можете экспортировать или удалить их в любой момент.
        </p>
      </div>
    </div>
  )
}
