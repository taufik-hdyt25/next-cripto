'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { chartData, chartStats } from '@/lib/mock-data'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Bar, ComposedChart
} from 'recharts'

const timeframes = ['1D', '1W', '1M', '3M', '1Y']

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: { value: number; name: string }[]; label?: string }) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border border-border bg-card p-3 shadow-xl text-xs">
      <p className="text-muted-foreground mb-1">{label}</p>
      <p className="font-mono font-bold text-foreground">
        ${Number(payload[0]?.value ?? 0).toLocaleString('en-US', { maximumFractionDigits: 0 })}
      </p>
    </div>
  )
}

export default function MarketChart() {
  const [tf, setTf] = useState('1D')
  const data = chartData[tf]

  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-bold text-foreground">BTC / USD</h2>
          <p className="text-2xl font-mono font-bold text-foreground mt-0.5">
            $108,420
            <span className="text-sm font-sans font-semibold text-[#10b981] ml-2">+1.34%</span>
          </p>
        </div>
        <div className="flex items-center gap-1 bg-accent/50 rounded-xl p-1">
          {timeframes.map(t => (
            <button
              key={t}
              onClick={() => setTf(t)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-xs font-semibold transition-all',
                tf === t
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
            <defs>
              <linearGradient id="priceGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis
              dataKey="time"
              tick={{ fontSize: 11, fill: '#6b7280' }}
              axisLine={false}
              tickLine={false}
              interval="preserveStartEnd"
            />
            <YAxis
              dataKey="price"
              tick={{ fontSize: 11, fill: '#6b7280', fontFamily: 'monospace' }}
              axisLine={false}
              tickLine={false}
              width={72}
              tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`}
              domain={['auto', 'auto']}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="volume" fill="rgba(59,130,246,0.12)" radius={[2, 2, 0, 0]} yAxisId={0} />
            <Area
              type="monotone"
              dataKey="price"
              stroke="#3b82f6"
              strokeWidth={2}
              fill="url(#priceGrad)"
              dot={false}
              activeDot={{ r: 4, fill: '#3b82f6', strokeWidth: 0 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-5 gap-3 mt-4 pt-4 border-t border-border">
        {Object.entries(chartStats).map(([key, val]) => (
          <div key={key} className="text-center">
            <p className="text-xs text-muted-foreground capitalize mb-0.5">{key}</p>
            <p className="text-xs font-mono font-bold text-foreground">{val}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
