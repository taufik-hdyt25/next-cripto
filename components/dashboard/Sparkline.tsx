interface SparklineProps {
  data: number[]
  positive?: boolean
  width?: number
  height?: number
  id?: string
}

export default function Sparkline({ data, positive = true, width = 64, height = 28, id = 'default' }: SparklineProps) {
  if (!data || data.length < 2) return null

  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1

  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width
    const y = height - ((v - min) / range) * height
    return `${x},${y}`
  })

  const pathD = `M ${pts.join(' L ')}`
  const areaD = `M 0,${height} L ${pts.join(' L ')} L ${width},${height} Z`
  const color = positive ? '#10b981' : '#ef4444'
  // Deterministic ID to avoid SSR/client hydration mismatch
  const gradId = `sp-${id}`

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaD} fill={`url(#${gradId})`} />
      <path d={pathD} className="sparkline" stroke={color} />
    </svg>
  )
}
