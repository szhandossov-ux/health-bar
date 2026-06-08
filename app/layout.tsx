import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Health Bar - Платформа здоровья',
  description: 'Персональная платформа отслеживания биомаркеров и здоровья для Казахстана',
  keywords: 'здоровье, биомаркеры, анализы, медицина, Казахстан',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body className="bg-white text-gray-900 dark:bg-slate-950 dark:text-gray-100">{children}</body>
    </html>
  )
}
