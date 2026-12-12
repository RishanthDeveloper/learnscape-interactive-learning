import { useChartColors } from '../../hooks/useChartColors'

export default function ChartTooltip({ active, payload, label, unit = '' }) {
  const c = useChartColors()
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border px-3 py-2 text-sm shadow-xl" style={{ background: c.tooltipBg, borderColor: c.tooltipBorder, color: c.text }}>
      <p className="mb-0.5 text-xs" style={{ color: c.axis }}>{label ?? payload[0].payload.name}</p>
      <p className="font-semibold">{payload[0].value}{unit}</p>
    </div>
  )
}
