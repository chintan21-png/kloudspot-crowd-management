import { Calendar, RefreshCw } from 'lucide-react'
import { useMemo, useState } from 'react'
import { AlertBanner } from '../components/ui/AlertBanner'
import { DemographicsPieChart } from '../features/overview/components/DemographicsPieChart'
import { DemographicsTimelineChart } from '../features/overview/components/DemographicsTimelineChart'
import { OccupancyChart } from '../features/overview/components/OccupancyChart'
import { MetricBlock } from '../features/overview/components/SummaryCard'
import { useOverviewAnalytics } from '../features/overview/hooks/useOverviewAnalytics'
import { useSite } from '../hooks/useSite'
import {
  computeDayOverDayDelta,
  formatDwellDuration,
  getTodayDateInputValue,
  getUtcRangeForDate,
} from '../utils/date'
import { getApiErrorMessage } from '../utils/error'

export function OverviewPage() {
  const today = getTodayDateInputValue()
  const [selectedDate, setSelectedDate] = useState(today)
  const { selectedSite, selectedSiteId, isLoadingSites, sitesError } = useSite()

  const {
    fromUtc,
    toUtc,
    yesterdayFromUtc,
    yesterdayToUtc,
    isToday,
  } = useMemo(() => getUtcRangeForDate(selectedDate), [selectedDate])

  const {
    dwellQuery,
    footfallQuery,
    occupancyQuery,
    demographicsQuery,
    yesterdayDwellQuery,
    yesterdayFootfallQuery,
    yesterdayOccupancyQuery,
    isFetchingAny,
    refreshAll,
  } = useOverviewAnalytics({
    siteId: selectedSiteId,
    fromUtc,
    toUtc,
    yesterdayFromUtc,
    yesterdayToUtc,
    isToday,
  })

  const occupancyData = occupancyQuery.data
  const latestOccupancy = occupancyData?.latestOccupancy ?? 0
  const occupancyDelta = computeDayOverDayDelta(
    occupancyData?.latestOccupancy,
    yesterdayOccupancyQuery.data?.latestOccupancy,
  )

  const footfallValue = footfallQuery.data?.footfall ?? 0
  const footfallDelta = computeDayOverDayDelta(
    footfallQuery.data?.footfall,
    yesterdayFootfallQuery.data?.footfall,
  )

  const dwellMinutes = dwellQuery.data?.avgDwellMinutes
  const dwellRecords = dwellQuery.data?.dwellRecords ?? 0
  const dwellDelta = computeDayOverDayDelta(
    dwellMinutes,
    yesterdayDwellQuery.data?.avgDwellMinutes,
  )

  const demographicsData = demographicsQuery.data

  const metricsLoading = isLoadingSites || occupancyQuery.isLoading
  const footfallLoading = isLoadingSites || footfallQuery.isLoading
  const dwellLoading = isLoadingSites || dwellQuery.isLoading
  const demographicsLoading = isLoadingSites || demographicsQuery.isLoading

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Overview</h1>
          {selectedSite && (
            <p className="mt-0.5 text-xs text-slate-500">
              {selectedSite.name} · {selectedSite.city}, {selectedSite.country}
            </p>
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
              aria-label="Select analytics date"
              max={today}
              value={selectedDate}
              onChange={(event) => {
                if (event.target.value) {
                  setSelectedDate(event.target.value)
                }
              }}
              className="h-9 rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-xs font-medium text-slate-700 shadow-xs focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20"
            />
          </label>

          <button
            type="button"
            onClick={refreshAll}
            disabled={isFetchingAny || !selectedSiteId}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 shadow-xs transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${isFetchingAny ? 'animate-spin text-brand-600' : 'text-slate-500'}`}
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

      <section aria-label="Occupancy" className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-800">Occupancy</h2>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="grid grid-cols-1 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white shadow-xs sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:col-span-2">
            <MetricBlock
              title="Live Occupancy"
              value={latestOccupancy.toLocaleString()}
              delta={occupancyDelta}
              fallbackSubtitle="Latest occupancy bucket"
              isLoading={metricsLoading}
              isError={occupancyQuery.isError}
              error={occupancyQuery.error}
            />

            <MetricBlock
              title={isToday ? "Today's Footfall" : 'Daily Footfall'}
              value={footfallValue.toLocaleString()}
              delta={footfallDelta}
              fallbackSubtitle="Total entry events recorded"
              isLoading={footfallLoading}
              isError={footfallQuery.isError}
              error={footfallQuery.error}
            />
          </div>

          <div className="rounded-xl border border-slate-200 bg-white shadow-xs">
            <MetricBlock
              title="Avg Dwell Time"
              value={formatDwellDuration(dwellMinutes)}
              delta={dwellDelta}
              fallbackSubtitle={`${dwellRecords.toLocaleString()} dwell ${
                dwellRecords === 1 ? 'record' : 'records'
              }`}
              isLoading={dwellLoading}
              isError={dwellQuery.isError}
              error={dwellQuery.error}
            />
          </div>
        </div>

        <OccupancyChart
          points={occupancyData?.points ?? []}
          isLive={isToday}
          isLoading={metricsLoading}
          isError={occupancyQuery.isError}
          error={occupancyQuery.error}
        />
      </section>

      <section aria-label="Demographics" className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-800">Demographics</h2>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <DemographicsPieChart
              totalMale={demographicsData?.totalMale ?? 0}
              totalFemale={demographicsData?.totalFemale ?? 0}
              totalCount={demographicsData?.totalCount ?? 0}
              isLoading={demographicsLoading}
              isError={demographicsQuery.isError}
              error={demographicsQuery.error}
            />
          </div>

          <div className="lg:col-span-8">
            <DemographicsTimelineChart
              points={demographicsData?.points ?? []}
              isLoading={demographicsLoading}
              isError={demographicsQuery.isError}
              error={demographicsQuery.error}
            />
          </div>
        </div>
      </section>
    </div>
  )
}
