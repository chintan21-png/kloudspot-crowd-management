import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { DemographicsPoint } from '../../../types/analytics'
import { ChartCard } from './ChartCard'

interface DemographicsTimelineChartProps {
  points: DemographicsPoint[]
  isLoading: boolean
  isError: boolean
  error: unknown
}

function DemographicsTooltip({
  active,
  payload,
}: {
  active?: boolean
  payload?: Array<{ payload?: DemographicsPoint }>
}) {
  if (!active || !payload?.length || !payload[0].payload) {
    return null
  }

  const point = payload[0].payload

  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-md">
      <p className="font-semibold text-slate-800">{point.label}</p>
      <div className="mt-1.5 space-y-1">
        <p className="flex items-center justify-between gap-4 text-slate-600">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#6da5a3]" />
            Male
          </span>
          <span className="font-semibold text-slate-900">
            {point.male.toLocaleString()}
          </span>
        </p>
        <p className="flex items-center justify-between gap-4 text-slate-600">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#addfdd]" />
            Female
          </span>
          <span className="font-semibold text-slate-900">
            {point.female.toLocaleString()}
          </span>
        </p>
      </div>
    </div>
  )
}

export function DemographicsTimelineChart({
  points,
  isLoading,
  isError,
  error,
}: DemographicsTimelineChartProps) {
  return (
    <ChartCard
      title="Demographics Analysis"
      isLoading={isLoading}
      isError={isError}
      error={error}
      isEmpty={points.length === 0}
      emptyMessage="No hourly demographic buckets recorded for this date."
      className="h-full"
      headerRight={
        <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#6da5a3]" />
            Male
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#addfdd]" />
            Female
          </span>
        </div>
      }
    >
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={points}
            margin={{ top: 10, right: 16, left: 6, bottom: 18 }}
          >
            <defs>
              <linearGradient id="maleGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6da5a3" stopOpacity={0.22} />
                <stop offset="95%" stopColor="#6da5a3" stopOpacity={0.01} />
              </linearGradient>
              <linearGradient id="femaleGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#addfdd" stopOpacity={0.28} />
                <stop offset="95%" stopColor="#addfdd" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#e2e8f0"
            />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 11, fill: '#64748b' }}
              tickLine={false}
              axisLine={{ stroke: '#cbd5e1' }}
              minTickGap={24}
              label={{
                value: 'Time',
                position: 'insideBottom',
                offset: -10,
                style: { fontSize: 11, fill: '#475569', fontWeight: 500 },
              }}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fontSize: 11, fill: '#64748b' }}
              tickLine={false}
              axisLine={{ stroke: '#cbd5e1' }}
              label={{
                value: 'Count',
                angle: -90,
                position: 'insideLeft',
                offset: 4,
                style: { fontSize: 11, fill: '#475569', fontWeight: 500 },
              }}
            />
            <Tooltip content={<DemographicsTooltip />} />
            <Area
              type="monotone"
              dataKey="male"
              name="Male"
              stroke="#6da5a3"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#maleGradient)"
            />
            <Area
              type="monotone"
              dataKey="female"
              name="Female"
              stroke="#97d4d1"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#femaleGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  )
}
