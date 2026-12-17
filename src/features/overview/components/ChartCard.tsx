import type { ReactNode } from 'react'
import { AlertBanner } from '../../../components/ui/AlertBanner'
import { getApiErrorMessage } from '../../../utils/error'

interface ChartCardProps {
  title: string
  subtitle?: string
  headerRight?: ReactNode
  isLoading?: boolean
  isError?: boolean
  error?: unknown
  isEmpty?: boolean
  emptyMessage?: string
  children: ReactNode
  className?: string
}

export function ChartCard({
  title,
  subtitle,
  headerRight,
  isLoading = false,
  isError = false,
  error,
  isEmpty = false,
  emptyMessage = 'No data available for the selected range.',
  children,
  className = '',
}: ChartCardProps) {
  return (
    <section
      className={`flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-xs ${className}`}
    >
      <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold text-slate-900">{title}</h2>
          {subtitle && (
            <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>
          )}
        </div>
        {headerRight}
      </div>

      {isLoading ? (
        <div
          className="flex h-72 items-end gap-2 rounded-lg bg-slate-50/70 p-4 animate-pulse"
          aria-busy="true"
        >
          <div className="h-20 flex-1 rounded bg-slate-200/80" />
          <div className="h-36 flex-1 rounded bg-slate-200/80" />
          <div className="h-28 flex-1 rounded bg-slate-200/80" />
          <div className="h-48 flex-1 rounded bg-slate-200/80" />
          <div className="h-40 flex-1 rounded bg-slate-200/80" />
          <div className="h-56 flex-1 rounded bg-slate-200/80" />
        </div>
      ) : isError ? (
        <div className="flex h-72 items-center justify-center">
          <AlertBanner variant="error" className="max-w-md">
            {getApiErrorMessage(error, 'Unable to load chart data.')}
          </AlertBanner>
        </div>
      ) : isEmpty ? (
        <div className="flex h-72 items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50/60 px-4 text-center">
          <p className="text-sm text-slate-500">{emptyMessage}</p>
        </div>
      ) : (
        <div className="w-full">{children}</div>
      )}
    </section>
  )
}
