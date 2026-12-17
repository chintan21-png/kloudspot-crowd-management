import { AlertBanner } from '../../../components/ui/AlertBanner'
import type { EntryExitRecord } from '../../../types/analytics'
import { formatDwellDuration, formatVisitTimestamp } from '../../../utils/date'
import { getApiErrorMessage } from '../../../utils/error'
import { PaginationControls } from './PaginationControls'

interface CrowdEntriesTableProps {
  records: EntryExitRecord[]
  totalRecords: number
  totalPages: number
  pageNumber: number
  pageSize: number
  isLoading: boolean
  isFetching: boolean
  isError: boolean
  error: unknown
  onPageChange: (nextPage: number) => void
  onPageSizeChange: (nextPageSize: number) => void
}

function getInitials(name: string): string {
  return (
    name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('') || 'V'
  )
}

function formatGender(record: EntryExitRecord): string {
  const raw = record.gender ?? record.sex
  if (!raw || typeof raw !== 'string' || raw.trim().length === 0) {
    return '--'
  }
  const normalized = raw.trim().toLowerCase()
  if (normalized === 'm' || normalized === 'male') return 'Male'
  if (normalized === 'f' || normalized === 'female') return 'Female'
  return raw.trim().charAt(0).toUpperCase() + raw.trim().slice(1)
}

export function CrowdEntriesTable({
  records,
  totalRecords,
  totalPages,
  pageNumber,
  pageSize,
  isLoading,
  isFetching,
  isError,
  error,
  onPageChange,
  onPageSizeChange,
}: CrowdEntriesTableProps) {
  if (isLoading) {
    return (
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="space-y-3 p-5 animate-pulse" aria-busy="true">
          <div className="h-9 w-full rounded-md bg-slate-100" />
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="h-12 w-full rounded-md bg-slate-100/80" />
          ))}
        </div>
      </div>
    )
  }

  if (isError) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
        <AlertBanner variant="error" title="Unable to load crowd entries">
          {getApiErrorMessage(
            error,
            'Failed to load visitor entry-exit records.',
          )}
        </AlertBanner>
      </div>
    )
  }

  if (records.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white px-4 text-center shadow-xs">
        <div>
          <p className="text-sm font-medium text-slate-700">
            No visitor entries found
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Try selecting another date or switching sites from the top bar.
          </p>
        </div>
      </div>
    )
  }

  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50/80 text-xs font-semibold uppercase tracking-wide text-slate-500">
            <tr>
              <th scope="col" className="px-5 py-3.5">
                Name
              </th>
              <th scope="col" className="px-5 py-3.5">
                Sex
              </th>
              <th scope="col" className="px-5 py-3.5">
                Entry
              </th>
              <th scope="col" className="px-5 py-3.5">
                Exit
              </th>
              <th scope="col" className="px-5 py-3.5">
                Dwell Time
              </th>
            </tr>
          </thead>

          <tbody
            className={`divide-y divide-slate-100 transition-opacity ${
              isFetching ? 'opacity-65' : 'opacity-100'
            }`}
          >
            {records.map((record, index) => {
              const displayName =
                record.personName?.trim() || record.personId || 'Unknown Visitor'
              const entryTime = formatVisitTimestamp(
                record.entryLocal,
                record.entryUtc,
              )
              const exitTime = formatVisitTimestamp(
                record.exitLocal,
                record.exitUtc,
              )
              const hasExited = exitTime !== '--'
              const dwellDisplay =
                typeof record.dwellMinutes === 'number' &&
                record.dwellMinutes > 0
                  ? formatDwellDuration(record.dwellMinutes)
                  : '--'

              return (
                <tr
                  key={`${record.personId}-${record.entryUtc}-${index}`}
                  className="hover:bg-slate-50/70"
                >
                  <td className="whitespace-nowrap px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-700">
                        {getInitials(displayName)}
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-slate-900">
                          {displayName}
                        </p>
                        {record.zoneName && (
                          <p className="text-[11px] text-slate-400">
                            {record.zoneName}
                          </p>
                        )}
                      </div>
                    </div>
                  </td>

                  <td className="whitespace-nowrap px-5 py-3.5 text-xs text-slate-700">
                    {formatGender(record)}
                  </td>

                  <td className="whitespace-nowrap px-5 py-3.5 text-xs font-medium text-slate-700">
                    {entryTime}
                  </td>

                  <td className="whitespace-nowrap px-5 py-3.5 text-xs text-slate-700">
                    {hasExited ? (
                      <span className="font-medium">{exitTime}</span>
                    ) : (
                      <span className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700 ring-1 ring-emerald-200">
                        Active
                      </span>
                    )}
                  </td>

                  <td className="whitespace-nowrap px-5 py-3.5 text-xs font-medium text-slate-800">
                    {dwellDisplay}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <PaginationControls
        pageNumber={pageNumber}
        pageSize={pageSize}
        totalRecords={totalRecords}
        totalPages={totalPages}
        isFetching={isFetching}
        onPageChange={onPageChange}
        onPageSizeChange={onPageSizeChange}
      />
    </section>
  )
}
