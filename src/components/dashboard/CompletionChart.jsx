import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import ChartTooltip from './ChartTooltip'
import { useChartColors } from '../../hooks/useChartColors'
import { useApp } from '../../context/AppContext'

export default function CompletionChart({ data }) {
  const c = useChartColors()
  const { reduceMotion } = useApp()
  return (
    <div role="img" aria-label={`Completion percentage for ${data.length} enrolled courses.`}>
      <ResponsiveContainer width="100%" height={Math.max(180, data.length * 52)}>
        <BarChart data={data} layout="vertical" margin={{ top: 0, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid stroke={c.grid} horizontal={false} />
          <XAxis type="number" domain={[0, 100]} stroke={c.axis} tickLine={false} axisLine={false} fontSize={12} unit="%" />
          <YAxis type="category" dataKey="name" width={96} stroke={c.axis} tickLine={false} axisLine={false} fontSize={12} />
          <Tooltip cursor={{ fill: c.grid }} content={<ChartTooltip unit="% complete" />} />
          <Bar dataKey="percent" radius={[0, 8, 8, 0]} barSize={18} background={{ fill: c.track, radius: 8 }} isAnimationActive={!reduceMotion}>
            {data.map((d) => <Cell key={d.id} fill={d.color} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
