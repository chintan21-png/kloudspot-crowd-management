import { Calendar, RefreshCw } from 'lucide-react'
import { useMemo, useState } from 'react'
import { AlertBanner } from '../components/ui/AlertBanner'
import { CrowdEntriesTable } from '../features/crowd-entries/components/CrowdEntriesTable'
import { useEntryExitQuery } from '../features/crowd-entries/hooks/useEntryExitQuery'
import { useSite } from '../hooks/useSite'
import { getTodayDateInputValue, getUtcRangeForDate } from '../utils/date'
import { getApiErrorMessage } from '../utils/error'

interface CrowdEntriesContentProps {
  selectedSiteId: string | null
  siteLabel?: string
  isLoadingSites: boolean
  sitesError: unknown
}

function CrowdEntriesContent({
  selectedSiteId,
  siteLabel,
  isLoadingSites,
  sitesError,
}: CrowdEntriesContentProps) {
  const today = getTodayDateInputValue()
  const [selectedDate, setSelectedDate] = useState(today)
  const [pageNumber, setPageNumber] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  const { fromUtc, toUtc } = useMemo(
    () => getUtcRangeForDate(selectedDate),
    [selectedDate],
  )

  const entryExitQuery = useEntryExitQuery({
    siteId: selectedSiteId,
    fromUtc,
    toUtc,
    pageSize,
    pageNumber,
  })

  const response = entryExitQuery.data
  const records = response?.records ?? []
  const totalRecords = response?.totalRecords ?? 0
  const totalPages = response?.totalPages ?? 1

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">
            Crowd Entries
          </h1>
          {siteLabel && (
            <p className="mt-0.5 text-xs text-slate-500">{siteLabel}</p>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          <label className="relative inline-flex items-center">
            <Calendar
              className="pointer-events-none absolute left-3 h-4 w-4 text-slate-500"
              aria-hidden="true"
            />
            <input
              type="date"
              aria-label="Select crowd entries date"
              max={today}
              value={selectedDate}
              onChange={(event) => {
                if (event.target.value) {
                  setSelectedDate(event.target.value)
                  setPageNumber(1)
                }
              }}
              className="h-9 rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-xs font-medium text-slate-700 shadow-xs focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20"
            />
          </label>

          <button
            type="button"
            onClick={() => void entryExitQuery.refetch()}
            disabled={entryExitQuery.isFetching || !selectedSiteId}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 shadow-xs transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${
                entryExitQuery.isFetching
                  ? 'animate-spin text-brand-600'
                  : 'text-slate-500'
              }`}
              aria-hidden="true"
            />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {sitesError ? (
        <AlertBanner variant="error" title="Unable to load sites">
          {getApiErrorMessage(sitesError, 'Failed to fetch sites list.')}
        </AlertBanner>
      ) : null}

      <CrowdEntriesTable
        records={records}
        totalRecords={totalRecords}
        totalPages={totalPages}
        pageNumber={pageNumber}
        pageSize={pageSize}
        isLoading={isLoadingSites || entryExitQuery.isLoading}
        isFetching={entryExitQuery.isFetching}
        isError={entryExitQuery.isError}
        error={entryExitQuery.error}
        onPageChange={(nextPage) => setPageNumber(nextPage)}
        onPageSizeChange={(nextPageSize) => {
          setPageSize(nextPageSize)
          setPageNumber(1)
        }}
      />
    </div>
  )
}

export function CrowdEntriesPage() {
  const { selectedSite, selectedSiteId, isLoadingSites, sitesError } = useSite()
  const siteLabel = selectedSite
    ? `${selectedSite.name} · ${selectedSite.city}, ${selectedSite.country}`
    : undefined

  return (
    <CrowdEntriesContent
      key={selectedSiteId ?? 'no-site'}
      selectedSiteId={selectedSiteId}
      siteLabel={siteLabel}
      isLoadingSites={isLoadingSites}
      sitesError={sitesError}
    />
  )
}
