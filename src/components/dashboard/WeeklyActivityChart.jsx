import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import ChartTooltip from './ChartTooltip'
import { useChartColors } from '../../hooks/useChartColors'
import { useApp } from '../../context/AppContext'

export default function WeeklyActivityChart({ data, goal }) {
  const c = useChartColors()
  const { reduceMotion } = useApp()
  const total = data.reduce((s, d) => s + d.minutes, 0)
  return (
    <div role="img" aria-label={`Weekly study activity. ${total} minutes in the last 7 days.`}>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data} margin={{ top: 8, right: 4, left: -18, bottom: 0 }}>
          <CartesianGrid stroke={c.grid} vertical={false} />
          <XAxis dataKey="label" stroke={c.axis} tickLine={false} axisLine={false} fontSize={12} />
          <YAxis stroke={c.axis} tickLine={false} axisLine={false} fontSize={12} unit="m" />
          <Tooltip cursor={{ fill: c.grid }} content={<ChartTooltip unit=" min" />} />
          <Bar dataKey="minutes" radius={[8, 8, 0, 0]} maxBarSize={36} isAnimationActive={!reduceMotion}>
            {data.map((d) => <Cell key={d.key} fill={d.minutes >= goal ? '#8b5cf6' : d.isToday ? '#a78bfa' : 'rgba(139,92,246,0.45)'} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
