import Link from 'next/link'
import { formatNumber } from '@/lib/utils'
import { StatusBadge } from './StatusBadge'
import { ArrowUpRight, ArrowDownRight } from 'lucide-react'
import type { BiomarkerResult, Biomarker } from '@/types'

interface BiomarkerCardProps {
  biomarker: Biomarker
  result?: BiomarkerResult
  showTrend?: boolean
  href?: string
}

export function BiomarkerCard({ biomarker, result, showTrend = false, href }: BiomarkerCardProps) {
  const content = (
    <div className="card-hover">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{biomarker.nameRu}</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400">{biomarker.category}</p>
        </div>
        {result && <StatusBadge status={result.status} size="sm" />}
      </div>

      {result && (
        <div className="space-y-3">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Ваш результат</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatNumber(result.value)}
                <span className="text-sm font-normal text-gray-500 dark:text-gray-400 ml-1">{biomarker.unit}</span>
              </p>
            </div>
            {showTrend && (
              <div className="flex items-center gap-1 text-sm">
                <ArrowUpRight size={16} className="text-green-600" />
                <span className="text-green-600">+0.5%</span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="bg-gray-50 dark:bg-slate-800 p-2 rounded">
              <p className="text-gray-600 dark:text-gray-400">Референс</p>
              <p className="font-semibold text-gray-900 dark:text-white">
                {formatNumber(biomarker.referenceMin)} - {formatNumber(biomarker.referenceMax)}
              </p>
            </div>
            <div className="bg-gray-50 dark:bg-slate-800 p-2 rounded">
              <p className="text-gray-600 dark:text-gray-400">Оптимум</p>
              <p className="font-semibold text-gray-900 dark:text-white">
                {formatNumber(biomarker.optimalMin)} - {formatNumber(biomarker.optimalMax)}
              </p>
            </div>
          </div>

          {result.interpretation && (
            <p className="text-xs text-gray-600 dark:text-gray-400 p-2 bg-blue-50 dark:bg-blue-950 rounded border border-blue-200 dark:border-blue-800">
              {result.interpretation}
            </p>
          )}
        </div>
      )}
    </div>
  )

  if (href) {
    return <Link href={href}>{content}</Link>
  }

  return content
}
