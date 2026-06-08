'use client'

import { useState } from 'react'
import { User, Mail, Trash2, Download } from 'lucide-react'

export default function ProfilePage() {
  const [formData, setFormData] = useState({
    firstName: localStorage.getItem('user_name')?.split(' ')[0] || '',
    lastName: localStorage.getItem('user_name')?.split(' ')[1] || '',
    email: localStorage.getItem('user_email') || '',
    birthDate: '',
    gender: '',
    height: '',
    weight: '',
    city: '',
    goals: [],
  })

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSave = () => {
    // Mock save - in real app, would call API
    alert('Профиль обновлён (mock)')
  }

  return (
    <div className="space-y-8 max-w-2xl">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Мой профиль</h1>
        <p className="text-gray-600 dark:text-gray-400">Управляйте вашей личной информацией</p>
      </div>

      {/* Personal Info */}
      <div className="card">
        <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-6">Личная информация</h3>

        <div className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">Имя</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">Фамилия</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              disabled
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white opacity-60"
            />
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Email нельзя изменить</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">Дата рождения</label>
              <input
                type="date"
                name="birthDate"
                value={formData.birthDate}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">Пол</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary"
              >
                <option value="">Выберите</option>
                <option value="male">Мужской</option>
                <option value="female">Женский</option>
                <option value="other">Другое</option>
              </select>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">Рост (см)</label>
              <input
                type="number"
                name="height"
                value={formData.height}
                onChange={handleChange}
                placeholder="175"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">Вес (кг)</label>
              <input
                type="number"
                name="weight"
                value={formData.weight}
                onChange={handleChange}
                placeholder="75"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">Город</label>
            <select
              name="city"
              value={formData.city}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary"
            >
              <option value="">Выберите город</option>
              <option value="Астана">Астана</option>
              <option value="Алматы">Алматы</option>
              <option value="Шымкент">Шымкент</option>
            </select>
          </div>

          <button onClick={handleSave} className="w-full btn-primary py-3 rounded-lg font-semibold">
            Сохранить изменения
          </button>
        </div>
      </div>

      {/* Data Management */}
      <div className="card">
        <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-6">Управление данными</h3>

        <div className="space-y-3">
          <button className="w-full flex items-center justify-between px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800">
            <div className="flex items-center gap-2 text-gray-900 dark:text-white font-medium">
              <Download size={20} />
              Загрузить мои данные
            </div>
            <span className="text-gray-500">→</span>
          </button>

          <button className="w-full flex items-center justify-between px-4 py-3 border border-red-300 dark:border-red-600 rounded-lg hover:bg-red-50 dark:hover:bg-red-950">
            <div className="flex items-center gap-2 text-red-600 dark:text-red-400 font-medium">
              <Trash2 size={20} />
              Удалить аккаунт
            </div>
            <span className="text-red-500">→</span>
          </button>
        </div>
      </div>

      {/* Privacy */}
      <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-xl p-6">
        <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Безопасность</h3>
        <p className="text-blue-800 dark:text-blue-200 text-sm mb-4">
          Ваши данные защищены банковским уровнем шифрования. Вы в контроле.
        </p>
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2 text-blue-800 dark:text-blue-200">
            <span className="text-lg">✓</span>
            Шифрование TLS 1.3
          </div>
          <div className="flex items-center gap-2 text-blue-800 dark:text-blue-200">
            <span className="text-lg">✓</span>
            Двухфакторная аутентификация
          </div>
          <div className="flex items-center gap-2 text-blue-800 dark:text-blue-200">
            <span className="text-lg">✓</span>
            GDPR соответствие
          </div>
        </div>
      </div>
    </div>
  )
}
