import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { ChartCard } from './ChartCard'

interface DemographicsPieChartProps {
  totalMale: number
  totalFemale: number
  totalCount: number
  isLoading: boolean
  isError: boolean
  error: unknown
}

const DEMOGRAPHIC_COLORS = {
  Males: '#6da5a3',
  Females: '#addfdd',
} as const

interface PieDatum {
  name: keyof typeof DEMOGRAPHIC_COLORS
  value: number
  percentage: number
}

function PieTooltip({
  active,
  payload,
}: {
  active?: boolean
  payload?: Array<{ payload?: PieDatum }>
}) {
  if (!active || !payload?.length || !payload[0].payload) {
    return null
  }

  const item = payload[0].payload

  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-md">
      <p className="font-semibold text-slate-800">{item.name}</p>
      <p className="mt-1 text-slate-600">
        Count:{' '}
        <span className="font-semibold text-slate-900">
          {item.value.toLocaleString()}
        </span>{' '}
        ({item.percentage.toFixed(1)}%)
      </p>
    </div>
  )
}

function PersonGlyph({ color }: { color: string }) {
  return (
    <svg
      width="14"
      height="18"
      viewBox="0 0 14 18"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="7" cy="3.2" r="2.2" fill={color} />
      <path
        d="M4.2 6.5C3.1 6.5 2.2 7.4 2.2 8.5V12H3.8V16.8H10.2V12H11.8V8.5C11.8 7.4 10.9 6.5 9.8 6.5H4.2Z"
        fill={color}
      />
    </svg>
  )
}

export function DemographicsPieChart({
  totalMale,
  totalFemale,
  totalCount,
  isLoading,
  isError,
  error,
}: DemographicsPieChartProps) {
  const data: PieDatum[] =
    totalCount > 0
      ? [
          {
            name: 'Males',
            value: totalMale,
            percentage: (totalMale / totalCount) * 100,
          },
          {
            name: 'Females',
            value: totalFemale,
            percentage: (totalFemale / totalCount) * 100,
          },
        ]
      : []

  return (
    <ChartCard
      title="Chart of Demographics"
      isLoading={isLoading}
      isError={isError}
      error={error}
      isEmpty={totalCount === 0}
      emptyMessage="No demographics data recorded for this date."
      className="h-full"
    >
      <div className="relative h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={62}
              outerRadius={84}
              paddingAngle={4}
              cornerRadius={6}
              startAngle={90}
              endAngle={-270}
              stroke="none"
            >
              {data.map((entry) => (
                <Cell
                  key={entry.name}
                  fill={DEMOGRAPHIC_COLORS[entry.name]}
                />
              ))}
            </Pie>
            <Tooltip content={<PieTooltip />} />
          </PieChart>
        </ResponsiveContainer>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[11px] font-medium text-slate-500">
            Total Crowd
          </span>
          <span className="text-lg font-bold text-slate-900">100%</span>
        </div>
      </div>

      <div className="mt-3 space-y-2.5 pt-1">
        {data.map((item) => (
          <div
            key={item.name}
            className="flex items-center gap-2 text-xs text-slate-700"
          >
            <PersonGlyph color={DEMOGRAPHIC_COLORS[item.name]} />
            <span className="font-semibold text-slate-900">
              {Math.round(item.percentage)}%
            </span>
            <span className="text-slate-700">{item.name}</span>
          </div>
        ))}
      </div>
    </ChartCard>
  )
}
