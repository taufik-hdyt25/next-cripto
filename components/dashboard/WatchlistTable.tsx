'use client'

import { useState } from 'react'
import { watchlistData } from '@/lib/mock-data'
import { Bookmark, BookmarkCheck } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function WatchlistTable() {
  const [bookmarked, setBookmarked] = useState<Set<string>>(new Set(['BTC', 'ETH', 'NVDA']))

  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-bold text-foreground">Watchlist</h2>
        <span className="text-xs text-muted-foreground">{watchlistData.length} assets</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left pb-3 text-xs font-semibold text-muted-foreground">Asset</th>
              <th className="text-right pb-3 text-xs font-semibold text-muted-foreground">Price</th>
              <th className="text-right pb-3 text-xs font-semibold text-muted-foreground">Change</th>
              <th className="text-right pb-3 text-xs font-semibold text-muted-foreground hidden md:table-cell">Volume</th>
              <th className="text-right pb-3 text-xs font-semibold text-muted-foreground hidden lg:table-cell">Market Cap</th>
              <th className="pb-3 w-8" />
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {watchlistData.map(row => (
              <tr key={row.symbol} className="hover:bg-accent/40 transition-colors group">
                <td className="py-3 pr-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0"
                      style={{ backgroundColor: row.color + '25', border: `1px solid ${row.color}35` }}
                    >
                      <span style={{ color: row.color }}>{row.symbol.slice(0, 2)}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{row.symbol}</p>
                      <p className="text-xs text-muted-foreground">{row.name}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3 text-right font-mono font-semibold text-foreground">{row.price}</td>
                <td className="py-3 text-right">
                  <span className={cn(
                    'text-xs font-semibold px-2 py-0.5 rounded-full',
                    row.isPos
                      ? 'text-[#10b981] bg-[#10b981]/10'
                      : 'text-destructive bg-destructive/10'
                  )}>
                    {row.change}
                  </span>
                </td>
                <td className="py-3 text-right text-muted-foreground font-mono text-xs hidden md:table-cell">{row.volume}</td>
                <td className="py-3 text-right text-muted-foreground font-mono text-xs hidden lg:table-cell">{row.marketCap}</td>
                <td className="py-3 text-center">
                  <button
                    onClick={() => {
                      const s = new Set(bookmarked)
                      if (s.has(row.symbol)) s.delete(row.symbol); else s.add(row.symbol)
                      setBookmarked(s)
                    }}
                    className="p-1 rounded-lg hover:bg-primary/10 transition-colors"
                  >
                    {bookmarked.has(row.symbol)
                      ? <BookmarkCheck className="w-4 h-4 text-primary" />
                      : <Bookmark className="w-4 h-4 text-muted-foreground group-hover:text-foreground" />}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
