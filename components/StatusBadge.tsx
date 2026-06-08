import { getStatusBadgeColor, getStatusLabel } from '@/lib/utils'
import type { BiomarkerStatus } from '@/types'

interface StatusBadgeProps {
  status: BiomarkerStatus
  size?: 'sm' | 'md' | 'lg'
}

export function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const sizeClasses = {
    sm: 'text-xs px-2 py-1',
    md: 'text-sm px-3 py-1.5',
    lg: 'text-base px-4 py-2',
  }

  return (
    <span className={`badge ${getStatusBadgeColor(status)} ${sizeClasses[size]}`}>{getStatusLabel(status)}</span>
  )
}
