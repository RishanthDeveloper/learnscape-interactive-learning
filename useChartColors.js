import { useApp } from '../context/AppContext'

// Recharts takes literal colours, so resolve them from the active theme.
export function useChartColors() {
  const { theme } = useApp()
  return theme === 'dark'
    ? { grid: 'rgba(255,255,255,0.07)', axis: '#9CA3AF', tooltipBg: '#171725', tooltipBorder: 'rgba(255,255,255,0.12)', text: '#fff', track: 'rgba(255,255,255,0.08)' }
    : { grid: 'rgba(17,17,27,0.08)', axis: '#5B6070', tooltipBg: '#ffffff', tooltipBorder: 'rgba(17,17,27,0.12)', text: '#12121C', track: 'rgba(17,17,27,0.08)' }
}
