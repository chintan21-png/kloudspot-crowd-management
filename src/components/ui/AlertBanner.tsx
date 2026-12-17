import { AlertCircle, CheckCircle2, Info } from 'lucide-react'
import type { ReactNode } from 'react'

type AlertVariant = 'error' | 'success' | 'info'

interface AlertBannerProps {
  variant?: AlertVariant
  title?: string
  children: ReactNode
  className?: string
}

const ALERT_STYLES: Record<
  AlertVariant,
  { container: string; icon: typeof AlertCircle; iconColor: string }
> = {
  error: {
    container: 'border-red-200 bg-red-50 text-red-800',
    icon: AlertCircle,
    iconColor: 'text-red-500',
  },
  success: {
    container: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    icon: CheckCircle2,
    iconColor: 'text-emerald-600',
  },
  info: {
    container: 'border-teal-200 bg-teal-50 text-teal-900',
    icon: Info,
    iconColor: 'text-teal-600',
  },
}

export function AlertBanner({
  variant = 'error',
  title,
  children,
  className = '',
}: AlertBannerProps) {
  const style = ALERT_STYLES[variant]
  const Icon = style.icon

  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={`flex items-start gap-2.5 rounded-md border px-3 py-2.5 text-xs leading-relaxed ${style.container} ${className}`}
    >
      <Icon
        className={`mt-0.5 h-4 w-4 shrink-0 ${style.iconColor}`}
        aria-hidden="true"
      />
      <div className="min-w-0 flex-1">
        {title && <p className="font-semibold">{title}</p>}
        <div>{children}</div>
      </div>
    </div>
  )
}
