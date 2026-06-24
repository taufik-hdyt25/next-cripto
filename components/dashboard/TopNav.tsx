'use client'

import { useState } from 'react'
import { Search, Bell, Sun, Moon, User, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function TopNav() {
  const [darkMode, setDarkMode] = useState(true)
  const [notifications] = useState(3)

  return (
    <header className="h-14 border-b border-border bg-[#0d1017]/80 backdrop-blur-sm sticky top-0 z-30 flex items-center px-5 gap-4">
      {/* Search */}
      <div className="relative flex-1 max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search stocks, crypto..."
          className="w-full h-8 pl-9 pr-3 rounded-lg bg-accent border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all"
        />
      </div>

      <div className="flex-1" />

      {/* Right side */}
      <div className="flex items-center gap-2">
        {/* Market Status */}
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#10b981]/30 bg-[#10b981]/10">
          <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" />
          <span className="text-xs font-medium text-[#10b981]">Markets Open</span>
        </div>

        {/* Notifications */}
        <button className="relative w-8 h-8 rounded-lg flex items-center justify-center hover:bg-accent transition-colors">
          <Bell className="w-4 h-4 text-muted-foreground" />
          {notifications > 0 && (
            <span className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full bg-destructive flex items-center justify-center text-[9px] font-bold text-white">
              {notifications}
            </span>
          )}
        </button>

        {/* Theme */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-accent transition-colors"
        >
          {darkMode
            ? <Moon className="w-4 h-4 text-muted-foreground" />
            : <Sun className="w-4 h-4 text-muted-foreground" />}
        </button>

        {/* Avatar */}
        <button className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-lg hover:bg-accent transition-colors">
          <div className="w-6 h-6 rounded-full bg-primary/30 flex items-center justify-center">
            <User className="w-3.5 h-3.5 text-primary" />
          </div>
          <span className="text-xs font-medium text-foreground">Alex</span>
          <ChevronDown className="w-3 h-3 text-muted-foreground" />
        </button>
      </div>
    </header>
  )
}
