import { alertsData } from '@/lib/mock-data'
import { TrendingUp, TrendingDown, Activity, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function PriceAlerts() {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-bold text-foreground">Price Alerts</h2>
        <button className="flex items-center gap-1 text-xs text-primary hover:text-primary/80 transition-colors">
          <Plus className="w-3.5 h-3.5" />
          Add Alert
        </button>
      </div>

      {/* Timeline */}
      <div className="relative">
        <div className="absolute left-3.5 top-0 bottom-0 w-px bg-border" />

        <div className="space-y-0">
          {alertsData.map((alert, i) => {
            const isUp = alert.type === 'up'
            const isVol = alert.type === 'volume'
            const Icon = isUp ? TrendingUp : isVol ? Activity : TrendingDown
            const color = isUp ? 'text-[#10b981]' : isVol ? 'text-primary' : 'text-destructive'
            const bg = isUp ? 'bg-[#10b981]/15 border-[#10b981]/25' : isVol ? 'bg-primary/15 border-primary/25' : 'bg-destructive/15 border-destructive/25'

            return (
              <div key={i} className="flex items-start gap-4 pl-0 pb-4 last:pb-0 group">
                {/* Dot */}
                <div className={cn('relative z-10 w-7 h-7 rounded-full border flex items-center justify-center shrink-0 mt-0.5', bg)}>
                  <Icon className={cn('w-3.5 h-3.5', color)} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0 rounded-xl bg-accent/40 hover:bg-accent/70 transition-colors p-3 border border-border/50">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-5 h-5 rounded-full text-[9px] font-bold flex items-center justify-center shrink-0"
                        style={{ backgroundColor: alert.icon + '25', color: alert.icon }}
                      >
                        {alert.asset.slice(0, 2)}
                      </span>
                      <p className="text-sm text-foreground">
                        <span className="font-bold">{alert.asset}</span>
                        {' '}
                        <span className="text-muted-foreground">{alert.event}</span>
                      </p>
                    </div>
                    <span className="text-[11px] text-muted-foreground shrink-0">{alert.time}</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
