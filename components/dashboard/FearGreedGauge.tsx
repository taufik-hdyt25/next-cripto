'use client'

import { marketOverview } from '@/lib/mock-data'

const zones = [
  { label: 'Extreme Fear', range: [0, 20], color: '#ef4444' },
  { label: 'Fear', range: [20, 40], color: '#f97316' },
  { label: 'Neutral', range: [40, 60], color: '#eab308' },
  { label: 'Greed', range: [60, 80], color: '#84cc16' },
  { label: 'Extreme Greed', range: [80, 100], color: '#10b981' },
]

function getColor(score: number) {
  for (const z of zones) if (score <= z.range[1]) return z.color
  return '#10b981'
}

export default function FearGreedGauge() {
  const score = marketOverview.fearGreedIndex
  const label = marketOverview.fearGreedLabel
  const color = getColor(score)

  // Gauge arc: 180° semicircle from left to right
  const cx = 110
  const cy = 100
  const r = 80
  const totalDeg = 180
  const pct = score / 100
  const startDeg = -180

  // Build arc segments
  const toRad = (d: number) => (d * Math.PI) / 180
  const arc = (start: number, end: number, col: string, key: string) => {
    const s = toRad(start - 90)
    const e = toRad(end - 90)
    const x1 = cx + r * Math.cos(s), y1 = cy + r * Math.sin(s)
    const x2 = cx + r * Math.cos(e), y2 = cy + r * Math.sin(e)
    const large = end - start > 180 ? 1 : 0
    return (
      <path
        key={key}
        d={`M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`}
        fill="none"
        stroke={col}
        strokeWidth={14}
        strokeLinecap="round"
        opacity={0.85}
      />
    )
  }

  // Needle
  const needleDeg = -180 + pct * 180
  const needleRad = toRad(needleDeg - 90)
  const nx = cx + (r - 8) * Math.cos(needleRad)
  const ny = cy + (r - 8) * Math.sin(needleRad)

  const currentZone = zones.find(z => score <= z.range[1])?.label ?? 'Extreme Greed'

  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <h2 className="text-base font-bold text-foreground mb-4">Fear & Greed Index</h2>

      <div className="flex flex-col items-center">
        <svg width={220} height={120} viewBox="0 0 220 115" className="overflow-visible">
          {/* Track */}
          {zones.map((z, i) => {
            const segStart = -180 + (z.range[0] / 100) * 180
            const segEnd = -180 + (z.range[1] / 100) * 180
            return arc(segStart, segEnd, z.color + '30', `track-${i}`)
          })}

          {/* Active zones up to score */}
          {zones.map((z, i) => {
            const segStart = -180 + (z.range[0] / 100) * 180
            const segEnd = -180 + (z.range[1] / 100) * 180
            const activeEnd = Math.min(segEnd, -180 + pct * 180)
            if (activeEnd <= segStart) return null
            return arc(segStart, activeEnd, z.color, `fill-${i}`)
          })}

          {/* Needle */}
          <line
            x1={cx} y1={cy}
            x2={nx} y2={ny}
            stroke={color}
            strokeWidth={2.5}
            strokeLinecap="round"
          />
          <circle cx={cx} cy={cy} r={5} fill={color} />
          <circle cx={cx} cy={cy} r={2.5} fill="var(--card)" />

          {/* Score text */}
          <text x={cx} y={cy + 22} textAnchor="middle" fontSize={28} fontWeight={700} fill={color} fontFamily="monospace">
            {score}
          </text>
          <text x={cx} y={cy + 36} textAnchor="middle" fontSize={10} fill="var(--muted-foreground)">
            / 100
          </text>
        </svg>

        <div className="text-center -mt-1 mb-4">
          <p className="text-lg font-bold" style={{ color }}>{currentZone}</p>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-2 flex-wrap justify-center">
          {zones.map(z => (
            <div key={z.label} className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: z.color }} />
              <span className="text-[10px] text-muted-foreground">{z.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
