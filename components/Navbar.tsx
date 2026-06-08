'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur dark:bg-slate-950/95">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary">
            <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-cyan-500 rounded-lg"></div>
            Health Bar
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/how-it-works" className="text-sm hover:text-primary transition-colors">
              Как работает
            </Link>
            <Link href="/biomarkers" className="text-sm hover:text-primary transition-colors">
              Биомаркеры
            </Link>
            <Link href="/pricing" className="text-sm hover:text-primary transition-colors">
              Цены
            </Link>
            <Link href="/faq" className="text-sm hover:text-primary transition-colors">
              FAQ
            </Link>
          </div>

          {/* Auth Links */}
          <div className="hidden md:flex items-center gap-4">
            <Link href="/login" className="text-sm hover:text-primary transition-colors">
              Вход
            </Link>
            <Link href="/signup" className="btn-primary text-sm px-4 py-2 rounded-lg">
              Начать
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link
              href="/how-it-works"
              className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg"
            >
              Как работает
            </Link>
            <Link href="/biomarkers" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg">
              Биомаркеры
            </Link>
            <Link href="/pricing" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg">
              Цены
            </Link>
            <Link href="/faq" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg">
              FAQ
            </Link>
            <Link
              href="/login"
              className="block px-4 py-2 text-center hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg"
            >
              Вход
            </Link>
            <Link href="/signup" className="block btn-primary text-center px-4 py-2 rounded-lg">
              Начать
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
