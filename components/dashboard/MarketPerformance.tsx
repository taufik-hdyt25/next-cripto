'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { topGainers, topLosers, mostActive, trending, sparklines } from '@/lib/mock-data'
import Sparkline from './Sparkline'
import { TrendingUp, TrendingDown, Activity, Flame } from 'lucide-react'

const tabs = [
  { id: 'gainers', label: 'Top Gainers', icon: TrendingUp, data: topGainers, positive: true },
  { id: 'losers', label: 'Top Losers', icon: TrendingDown, data: topLosers, positive: false },
  { id: 'active', label: 'Most Active', icon: Activity, data: mostActive, positive: true },
  { id: 'trending', label: 'Trending', icon: Flame, data: trending, positive: true },
]

interface AssetRow {
  symbol: string
  name: string
  price: string
  change: string
  volume: string
  color: string
}

function AssetRow({ item, positive }: { item: AssetRow; positive: boolean }) {
  const sparkData = sparklines[item.symbol] ?? [1, 2, 1, 3, 2, 4, 3, 4, 5, 5]
  const isPos = item.change.startsWith('+')

  return (
    <div className="flex items-center gap-3 py-2.5 px-3 rounded-xl hover:bg-accent/60 transition-colors cursor-pointer group">
      {/* Logo placeholder */}
      <div
        className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-white text-[10px] font-bold"
        style={{ backgroundColor: item.color + '33', border: `1px solid ${item.color}44` }}
      >
        <span style={{ color: item.color }}>{item.symbol.slice(0, 2)}</span>
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-foreground">{item.symbol}</p>
        <p className="text-xs text-muted-foreground truncate">{item.name}</p>
      </div>

      <Sparkline data={sparkData} positive={isPos} width={56} height={24} id={item.symbol} />

      <div className="text-right min-w-[80px]">
        <p className="text-sm font-mono font-semibold text-foreground">{item.price}</p>
        <p className={cn('text-xs font-semibold', isPos ? 'text-[#10b981]' : 'text-destructive')}>
          {item.change}
        </p>
      </div>
    </div>
  )
}

export default function MarketPerformance() {
  const [active, setActive] = useState('gainers')
  const current = tabs.find(t => t.id === active)!

  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <h2 className="text-base font-bold text-foreground mb-4">Market Performance</h2>

      {/* Tab grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-4">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActive(id)}
            className={cn(
              'flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-150',
              active === id
                ? 'bg-primary/15 text-primary border border-primary/30'
                : 'bg-accent/50 text-muted-foreground hover:text-foreground hover:bg-accent border border-transparent'
            )}
          >
            <Icon className="w-3.5 h-3.5" />
            {label}
          </button>
        ))}
      </div>

      {/* Asset rows */}
      <div className="space-y-0.5">
        {current.data.map(item => (
          <AssetRow key={item.symbol} item={item} positive={current.positive} />
        ))}
      </div>
    </div>
  )
}
