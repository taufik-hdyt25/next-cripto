'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard, TrendingUp, BarChart2, Bitcoin, Newspaper,
  Bookmark, Briefcase, Bell, BrainCircuit, Tag, Settings,
  ChevronRight, Zap, User, Star
} from 'lucide-react'

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: BarChart2, label: 'Markets' },
  { icon: TrendingUp, label: 'Stocks' },
  { icon: Bitcoin, label: 'Crypto' },
  { icon: Newspaper, label: 'News' },
  { icon: Bookmark, label: 'Watchlist' },
  { icon: Briefcase, label: 'Portfolio' },
  { icon: Bell, label: 'Alerts', badge: '3' },
  { icon: BrainCircuit, label: 'AI Analysis', badge: 'PRO' },
  { icon: Tag, label: 'Pricing' },
  { icon: Settings, label: 'Settings' },
]

export default function Sidebar() {
  const [active, setActive] = useState('Dashboard')

  return (
    <aside className="w-[220px] min-h-screen flex flex-col bg-[#0d1017] border-r border-border shrink-0">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-border">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center glow-blue">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-[15px] tracking-tight text-foreground">NexusTrade</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {navItems.map(({ icon: Icon, label, badge }) => (
          <button
            key={label}
            onClick={() => setActive(label)}
            className={cn(
              'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group',
              active === label
                ? 'bg-primary/15 text-primary'
                : 'text-muted-foreground hover:text-foreground hover:bg-accent'
            )}
          >
            <Icon className={cn('w-4 h-4 shrink-0', active === label ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground')} />
            <span className="flex-1 text-left">{label}</span>
            {badge === 'PRO' && (
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-primary/20 text-primary border border-primary/30">PRO</span>
            )}
            {badge && badge !== 'PRO' && (
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-destructive/20 text-destructive">{badge}</span>
            )}
          </button>
        ))}
      </nav>

      {/* Upgrade Card */}
      <div className="px-3 pb-3">
        <div className="rounded-xl p-3 bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20">
          <div className="flex items-center gap-2 mb-2">
            <Star className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-semibold text-foreground">Upgrade to Pro</span>
          </div>
          <p className="text-[11px] text-muted-foreground mb-2.5 leading-relaxed">
            Unlock AI insights, real-time alerts & advanced charts.
          </p>
          <button className="w-full py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors">
            Upgrade Now
          </button>
        </div>
      </div>

      {/* User Profile */}
      <div className="px-3 py-3 border-t border-border">
        <div className="flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-accent transition-colors cursor-pointer group">
          <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
            <User className="w-4 h-4 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-foreground truncate">Alex Morgan</p>
            <p className="text-[10px] text-muted-foreground truncate">alex@nexustrade.io</p>
          </div>
          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground transition-colors" />
        </div>
      </div>
    </aside>
  )
}
