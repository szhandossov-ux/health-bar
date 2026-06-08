'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface FAQItem {
  id: string
  question: string
  answer: string
}

interface FAQAccordionProps {
  items: FAQItem[]
}

export function FAQAccordion({ items }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id || null)

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div key={item.id} className="card">
          <button
            onClick={() => setOpenId(openId === item.id ? null : item.id)}
            className="w-full flex items-center justify-between gap-4 text-left"
          >
            <h3 className="font-semibold text-lg text-gray-900 dark:text-white">{item.question}</h3>
            <ChevronDown
              size={20}
              className={`flex-shrink-0 text-gray-500 transition-transform ${
                openId === item.id ? 'rotate-180' : ''
              }`}
            />
          </button>

          {openId === item.id && (
            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{item.answer}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
