import type { BiomarkerStatus, BiomarkerResult, Biomarker } from '@/types'

export function getBiomarkerStatus(result: BiomarkerResult, biomarker: Biomarker): BiomarkerStatus {
  if (!result || !biomarker) return 'unknown'

  const { value } = result
  const { optimalMin, optimalMax, referenceMin, referenceMax } = biomarker

  if (value >= optimalMin && value <= optimalMax) {
    return 'optimal'
  }

  if (value >= referenceMin && value <= referenceMax) {
    return 'attention'
  }

  return 'risk'
}

export function getStatusColor(status: BiomarkerStatus): string {
  const colors = {
    optimal: 'bg-optimal text-white',
    attention: 'bg-attention text-white',
    risk: 'bg-risk text-white',
    unknown: 'bg-unknown text-white',
  }
  return colors[status] || colors.unknown
}

export function getStatusBadgeColor(status: BiomarkerStatus): string {
  const colors = {
    optimal: 'bg-green-100 text-green-800',
    attention: 'bg-amber-100 text-amber-800',
    risk: 'bg-red-100 text-red-800',
    unknown: 'bg-gray-100 text-gray-800',
  }
  return colors[status] || colors.unknown
}

export function getStatusLabel(status: BiomarkerStatus): string {
  const labels = {
    optimal: 'Оптимально',
    attention: 'Внимание',
    risk: 'Риск',
    unknown: 'Неизвестно',
  }
  return labels[status] || 'Неизвестно'
}

export function formatNumber(value: number | null | undefined, decimals = 2): string {
  if (value === null || value === undefined) return '—'
  return value.toLocaleString('ru-RU', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
}

export function formatPrice(priceKzt: number): string {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'KZT',
    minimumFractionDigits: 0,
  }).format(priceKzt)
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function formatDatetime(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function getHealthScoreColor(score: number): string {
  if (score >= 75) return 'text-green-600'
  if (score >= 50) return 'text-amber-600'
  return 'text-red-600'
}

export function getHealthScoreBg(score: number): string {
  if (score >= 75) return 'bg-green-50 border-green-200'
  if (score >= 50) return 'bg-amber-50 border-amber-200'
  return 'bg-red-50 border-red-200'
}

export function calculateHealthScore(
  optimalCount: number,
  attentionCount: number,
  riskCount: number,
): number {
  const total = optimalCount + attentionCount + riskCount
  if (total === 0) return 0

  const optimalScore = optimalCount * 100
  const attentionScore = attentionCount * 50
  const riskScore = riskCount * 0

  const score = (optimalScore + attentionScore + riskScore) / (total * 100)
  return Math.round(score * 100)
}

export function getHealthScoreStatus(score: number): 'optimal' | 'attention' | 'risk' {
  if (score >= 75) return 'optimal'
  if (score >= 50) return 'attention'
  return 'risk'
}

export function cn(...classes: (string | boolean | undefined)[]): string {
  return classes.filter(Boolean).join(' ')
}

export function generateMockToken(): string {
  return 'mock_token_' + Math.random().toString(36).substr(2, 9)
}

export function getDaysUntilNextTest(lastTestDate: string, testsPerYear: number): number {
  const lastTest = new Date(lastTestDate)
  const daysBetweenTests = Math.floor(365 / testsPerYear)
  const nextTest = new Date(lastTest.getTime() + daysBetweenTests * 24 * 60 * 60 * 1000)
  const today = new Date()
  const daysRemaining = Math.ceil((nextTest.getTime() - today.getTime()) / (24 * 60 * 60 * 1000))
  return Math.max(0, daysRemaining)
}

export function getStatusText(status: string): string {
  const statusMap: Record<string, string> = {
    pending: 'В ожидании',
    scheduled: 'Запланировано',
    sample_collected: 'Образец собран',
    processing: 'Обработка',
    completed: 'Завершено',
    cancelled: 'Отменено',
    active: 'Активна',
    paused: 'На паузе',
    reviewed: 'Проверено',
    urgent: 'Срочно',
  }
  return statusMap[status] || status
}
