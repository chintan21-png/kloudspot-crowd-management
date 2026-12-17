import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { OccupancyPoint } from '../../../types/analytics'
import { ChartCard } from './ChartCard'

interface OccupancyChartProps {
  points: OccupancyPoint[]
  isLive: boolean
  isLoading: boolean
  isError: boolean
  error: unknown
}

interface TooltipPayloadItem {
  value?: number
  payload?: OccupancyPoint
}

function OccupancyTooltip({
  active,
  payload,
}: {
  active?: boolean
  payload?: TooltipPayloadItem[]
}) {
  if (!active || !payload?.length || !payload[0].payload) {
    return null
  }

  const point = payload[0].payload

  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-md">
      <p className="font-semibold text-slate-800">{point.label}</p>
      <p className="mt-1 flex items-center gap-1.5 text-slate-600">
        <span className="h-2 w-2 rounded-full bg-[#4e9a97]" />
        Occupancy:{' '}
        <span className="font-semibold text-slate-900">
          {point.occupancy.toLocaleString()}
        </span>
      </p>
    </div>
  )
}

function LiveReferenceLabel({
  viewBox,
}: {
  viewBox?: { x?: number; y?: number }
}) {
  const x = viewBox?.x ?? 0
  const y = viewBox?.y ?? 0

  return (
    <g transform={`translate(${x - 10}, ${y - 2})`}>
      <rect
        x={0}
        y={0}
        width={20}
        height={32}
        rx={4}
        fill="#b91c1c"
      />
      <text
        x={10}
        y={16}
        fill="#ffffff"
        fontSize={9}
        fontWeight={700}
        textAnchor="middle"
        dominantBaseline="central"
        transform="rotate(-90 10 16)"
      >
        LIVE
      </text>
    </g>
  )
}

export function OccupancyChart({
  points,
  isLive,
  isLoading,
  isError,
  error,
}: OccupancyChartProps) {
  const latestLabel =
    isLive && points.length > 0 ? points[points.length - 1].label : null

  return (
    <ChartCard
      title="Overall Occupancy"
      isLoading={isLoading}
      isError={isError}
      error={error}
      isEmpty={points.length === 0}
      emptyMessage="No occupancy buckets recorded for this date."
      headerRight={
        <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
          <span className="h-2.5 w-2.5 rounded-full bg-[#008985]" />
          <span>Occupancy</span>
        </div>
      }
    >
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={points}
            margin={{ top: 18, right: 20, left: 6, bottom: 18 }}
          >
            <defs>
              <linearGradient id="occupancyGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4e9a97" stopOpacity={0.22} />
                <stop offset="95%" stopColor="#4e9a97" stopOpacity={0.01} />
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
            <Tooltip content={<OccupancyTooltip />} />
            <Area
              type="monotone"
              dataKey="occupancy"
              stroke="#4e9a97"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#occupancyGradient)"
              activeDot={{ r: 5, fill: '#008985', stroke: '#ffffff', strokeWidth: 2 }}
            />
            {latestLabel && (
              <ReferenceLine
                x={latestLabel}
                stroke="#b91c1c"
                strokeDasharray="4 4"
                strokeWidth={1.5}
                label={<LiveReferenceLabel />}
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  )
}
