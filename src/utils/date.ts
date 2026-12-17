/**
 * Returns today's date in YYYY-MM-DD format in the user's local timezone.
 */
export function getTodayDateInputValue(): string {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const ONE_DAY_MS = 24 * 60 * 60 * 1000

/**
 * Converts a YYYY-MM-DD local date string into UTC epoch millisecond bounds,
 * along with the preceding 24h bounds for day-over-day comparison.
 */
export function getUtcRangeForDate(dateString: string): {
  fromUtc: number
  toUtc: number
  yesterdayFromUtc: number
  yesterdayToUtc: number
  isToday: boolean
} {
  const [yearStr, monthStr, dayStr] = dateString.split('-')
  const year = Number(yearStr)
  const month = Number(monthStr) - 1
  const day = Number(dayStr)

  const start = new Date(year, month, day, 0, 0, 0, 0)
  const end = new Date(year, month, day, 23, 59, 59, 999)
  const isToday = dateString === getTodayDateInputValue()
  const nowMs = Date.now()

  const fromUtc = start.getTime()
  const toUtc = isToday ? Math.min(end.getTime(), nowMs) : end.getTime()

  return {
    fromUtc,
    toUtc,
    yesterdayFromUtc: fromUtc - ONE_DAY_MS,
    yesterdayToUtc: toUtc - ONE_DAY_MS,
    isToday,
  }
}

/**
 * Formats an epoch timestamp (seconds or milliseconds) as HH:MM.
 */
export function formatBucketTime(
  rawTime: number | string | undefined,
  fallbackLabel?: string,
): { timestamp: number; label: string } {
  if (typeof rawTime === 'number' && Number.isFinite(rawTime)) {
    const ms = rawTime < 1e12 ? rawTime * 1000 : rawTime
    const date = new Date(ms)
    if (!Number.isNaN(date.getTime())) {
      return {
        timestamp: ms,
        label: date.toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }),
      }
    }
  }

  if (typeof rawTime === 'string' && rawTime.trim().length > 0) {
    const parsedMs = Date.parse(rawTime)
    if (!Number.isNaN(parsedMs)) {
      return {
        timestamp: parsedMs,
        label: new Date(parsedMs).toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }),
      }
    }
    return { timestamp: 0, label: rawTime }
  }

  return { timestamp: 0, label: fallbackLabel || '--:--' }
}

/**
 * Formats average dwell time given in minutes into "08min 30sec" format.
 */
export function formatDwellDuration(avgMinutes: number | undefined): string {
  if (
    typeof avgMinutes !== 'number' ||
    !Number.isFinite(avgMinutes) ||
    avgMinutes < 0
  ) {
    return '00min 00sec'
  }
  const totalSeconds = Math.round(avgMinutes * 60)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, '0')}min ${String(seconds).padStart(2, '0')}sec`
}

export interface ComparisonDelta {
  percent: number
  direction: 'up' | 'down' | 'flat'
  label: string
}

export function computeDayOverDayDelta(
  currentValue: number | undefined,
  previousValue: number | undefined,
): ComparisonDelta | null {
  if (
    typeof currentValue !== 'number' ||
    typeof previousValue !== 'number' ||
    !Number.isFinite(currentValue) ||
    !Number.isFinite(previousValue)
  ) {
    return null
  }

  if (previousValue === 0) {
    if (currentValue === 0) {
      return { percent: 0, direction: 'flat', label: 'Same as yesterday' }
    }
    return null
  }

  const diffPercent = Math.round(
    ((currentValue - previousValue) / previousValue) * 100,
  )

  if (diffPercent === 0) {
    return { percent: 0, direction: 'flat', label: 'Same as yesterday' }
  }

  const absPercent = Math.abs(diffPercent)
  return {
    percent: absPercent,
    direction: diffPercent > 0 ? 'up' : 'down',
    label:
      diffPercent > 0
        ? `${absPercent}% More than yesterday`
        : `${absPercent}% Less than yesterday`,
  }
}

/**
 * Formats an entry/exit timestamp from either a pre-formatted local string
 * or a UTC epoch timestamp (seconds or milliseconds).
 */
export function formatVisitTimestamp(
  localValue: string | undefined,
  utcValue: number | undefined,
): string {
  if (typeof localValue === 'string' && localValue.trim().length > 0) {
    const trimmed = localValue.trim()
    const parsedMs = Date.parse(trimmed)
    if (!Number.isNaN(parsedMs)) {
      return new Date(parsedMs).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      })
    }
    return trimmed
  }

  if (typeof utcValue === 'number' && Number.isFinite(utcValue) && utcValue > 0) {
    const ms = utcValue < 1e12 ? utcValue * 1000 : utcValue
    const date = new Date(ms)
    if (!Number.isNaN(date.getTime())) {
      return date.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      })
    }
  }

  return '--'
}
