'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import Link from 'next/link'
import { Home, BarChart3, FileText, Pill, Settings, LogOut, LayoutGrid } from 'lucide-react'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('auth_token')
    if (!token) {
      router.push('/login')
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem('auth_token')
    localStorage.removeItem('user_email')
    localStorage.removeItem('user_name')
    router.push('/')
  }

  const userName = localStorage.getItem('user_name') || 'Пользователь'

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-slate-950">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-slate-900 border-r border-gray-200 dark:border-gray-800 overflow-y-auto">
        {/* Logo */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-800">
          <Link href="/dashboard" className="flex items-center gap-2 font-bold text-xl text-primary">
            <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-cyan-500 rounded-lg"></div>
            Health Bar
          </Link>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          <Link
            href="/dashboard"
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors text-gray-700 dark:text-gray-300"
          >
            <Home size={20} />
            <span>Обзор</span>
          </Link>

          <Link
            href="/dashboard/biomarkers"
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors text-gray-700 dark:text-gray-300"
          >
            <BarChart3 size={20} />
            <span>Биомаркеры</span>
          </Link>

          <Link
            href="/dashboard/action-plan"
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors text-gray-700 dark:text-gray-300"
          >
            <Pill size={20} />
            <span>План действий</span>
          </Link>

          <Link
            href="/dashboard/reports"
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors text-gray-700 dark:text-gray-300"
          >
            <FileText size={20} />
            <span>Отчёты</span>
          </Link>

          <Link
            href="/dashboard/add-ons"
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors text-gray-700 dark:text-gray-300"
          >
            <LayoutGrid size={20} />
            <span>Дополнения</span>
          </Link>
        </nav>

        {/* User Profile */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-slate-900 w-64 space-y-4">
          <Link
            href="/dashboard/profile"
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors text-gray-700 dark:text-gray-300"
          >
            <Settings size={20} />
            <span>Профиль</span>
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors text-gray-700 dark:text-gray-300"
          >
            <LogOut size={20} />
            <span>Выход</span>
          </button>

          <div className="px-4 py-3 rounded-lg bg-gray-50 dark:bg-slate-800">
            <p className="text-xs text-gray-600 dark:text-gray-400">Вы вошли как</p>
            <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{userName}</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">{children}</div>
      </main>
    </div>
  )
}
