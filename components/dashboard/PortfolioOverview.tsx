'use client'

import { portfolioData } from '@/lib/mock-data'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { DollarSign, TrendingUp, BarChart2, Percent } from 'lucide-react'

const cards = [
  { label: 'Total Value', value: portfolioData.totalValue, icon: DollarSign, color: 'text-primary', bg: 'bg-primary/10' },
  { label: "Today's Profit", value: portfolioData.todayProfit, sub: portfolioData.todayProfitPct, icon: TrendingUp, color: 'text-[#10b981]', bg: 'bg-[#10b981]/10' },
  { label: 'Total Profit', value: portfolioData.totalProfit, sub: portfolioData.totalProfitPct, icon: BarChart2, color: 'text-[#10b981]', bg: 'bg-[#10b981]/10' },
  { label: 'ROI', value: portfolioData.roi, icon: Percent, color: 'text-[#f59e0b]', bg: 'bg-[#f59e0b]/10' },
]

function CustomTooltip({ active, payload }: { active?: boolean; payload?: { name: string; value: number }[] }) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border border-border bg-card p-2 text-xs shadow-xl">
      <p className="font-semibold text-foreground">{payload[0].name}</p>
      <p className="text-muted-foreground">{payload[0].value}%</p>
    </div>
  )
}

export default function PortfolioOverview() {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <h2 className="text-base font-bold text-foreground mb-4">Portfolio Overview</h2>

      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        {cards.map(({ label, value, sub, icon: Icon, color, bg }) => (
          <div key={label} className={`rounded-xl p-3 ${bg} border border-border/50 flex items-start gap-2.5`}>
            <div className={`w-8 h-8 rounded-lg ${bg} border border-border/50 flex items-center justify-center shrink-0`}>
              <Icon className={`w-4 h-4 ${color}`} />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">{label}</p>
              <p className={`text-sm font-bold font-mono ${color}`}>{value}</p>
              {sub && <p className="text-[11px] text-[#10b981]">{sub}</p>}
            </div>
          </div>
        ))}
      </div>

      {/* Donut chart */}
      <div className="flex items-center gap-4">
        <div className="w-32 h-32 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={portfolioData.allocation}
                cx="50%"
                cy="50%"
                innerRadius={38}
                outerRadius={58}
                paddingAngle={2}
                dataKey="value"
              >
                {portfolioData.allocation.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="flex-1 space-y-2">
          {portfolioData.allocation.map(item => (
            <div key={item.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-xs text-muted-foreground">{item.name}</span>
              </div>
              <span className="text-xs font-semibold text-foreground">{item.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
