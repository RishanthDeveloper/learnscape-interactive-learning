import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import ChartTooltip from './ChartTooltip'
import { useChartColors } from '../../hooks/useChartColors'
import { useApp } from '../../context/AppContext'

export default function HoursChart({ data }) {
  const c = useChartColors()
  const { reduceMotion } = useApp()
  return (
    <div role="img" aria-label={`Learning hours per month for the last ${data.length} months.`}>
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
          <defs>
            <linearGradient id="hoursFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.55} />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke={c.grid} vertical={false} />
          <XAxis dataKey="month" stroke={c.axis} tickLine={false} axisLine={false} fontSize={12} />
          <YAxis stroke={c.axis} tickLine={false} axisLine={false} fontSize={12} unit="h" />
          <Tooltip content={<ChartTooltip unit=" hours" />} />
          <Area type="monotone" dataKey="hours" stroke="#a78bfa" strokeWidth={2.5} fill="url(#hoursFill)" isAnimationActive={!reduceMotion} dot={{ r: 3, fill: '#a78bfa', strokeWidth: 0 }} activeDot={{ r: 6 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
