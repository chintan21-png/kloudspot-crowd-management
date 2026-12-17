import { Minus, TrendingDown, TrendingUp } from 'lucide-react'
import type { ComparisonDelta } from '../../../utils/date'
import { getApiErrorMessage } from '../../../utils/error'

export interface MetricBlockProps {
  title: string
  value: string
  delta?: ComparisonDelta | null
  fallbackSubtitle?: string
  isLoading?: boolean
  isError?: boolean
  error?: unknown
  className?: string
}

export function MetricBlock({
  title,
  value,
  delta,
  fallbackSubtitle,
  isLoading = false,
  isError = false,
  error,
  className = '',
}: MetricBlockProps) {
  return (
    <div className={`flex flex-col justify-between p-5 ${className}`}>
      <h3 className="text-sm font-medium text-slate-700">{title}</h3>

      <div className="mt-3">
        {isLoading ? (
          <div className="space-y-2.5 animate-pulse" aria-busy="true">
            <div className="h-8 w-24 rounded-md bg-slate-200" />
            <div className="h-3.5 w-36 rounded bg-slate-100" />
          </div>
        ) : isError ? (
          <div className="space-y-1">
            <p className="text-2xl font-semibold text-slate-400">--</p>
            <p className="text-xs text-red-600">
              {getApiErrorMessage(error, 'Failed to load metric')}
            </p>
          </div>
        ) : (
          <>
            <p className="text-3xl font-semibold tracking-tight text-slate-900">
              {value}
            </p>

            {delta ? (
              <div className="mt-2.5 flex items-center gap-1.5 text-xs">
                {delta.direction === 'up' && (
                  <TrendingUp
                    className="h-3.5 w-3.5 shrink-0 text-emerald-500"
                    aria-hidden="true"
                  />
                )}
                {delta.direction === 'down' && (
                  <TrendingDown
                    className="h-3.5 w-3.5 shrink-0 text-rose-500"
                    aria-hidden="true"
                  />
                )}
                {delta.direction === 'flat' && (
                  <Minus
                    className="h-3.5 w-3.5 shrink-0 text-slate-400"
                    aria-hidden="true"
                  />
                )}
                <span className="text-slate-500">{delta.label}</span>
              </div>
            ) : (
              fallbackSubtitle && (
                <p className="mt-2.5 text-xs text-slate-400">
                  {fallbackSubtitle}
                </p>
              )
            )}
          </>
        )}
      </div>
    </div>
  )
}
