import { BrainCircuit, TrendingUp, Shield, Target, Sparkles } from 'lucide-react'

export default function AIInsight() {
  return (
    <div className="rounded-2xl border border-primary/20 bg-card p-5 relative overflow-hidden glow-blue">
      {/* Background glow */}
      <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-[#8b5cf6]/8 blur-3xl pointer-events-none" />

      <div className="relative">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center">
              <BrainCircuit className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h2 className="text-base font-bold text-foreground">AI Market Insight</h2>
              <p className="text-xs text-muted-foreground">Powered by NexusAI</p>
            </div>
          </div>
          {/* PRO badge with glow */}
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-primary/30 blur-md" />
            <span className="relative flex items-center gap-1 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold border border-primary/50 shadow-lg">
              <Sparkles className="w-3 h-3" />
              PRO
            </span>
          </div>
        </div>

        {/* AI Score */}
        <div className="flex items-center gap-6 mb-5">
          <div className="text-center">
            <div className="relative w-16 h-16">
              <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
                <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(59,130,246,0.15)" strokeWidth="6" />
                <circle
                  cx="32" cy="32" r="26"
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 26 * 0.84} ${2 * Math.PI * 26}`}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-lg font-mono font-bold text-primary">84</span>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-1">AI Score</p>
          </div>

          <div className="flex-1 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-[#10b981]/10 border border-[#10b981]/20 p-3">
              <div className="flex items-center gap-1.5 mb-1">
                <TrendingUp className="w-3.5 h-3.5 text-[#10b981]" />
                <span className="text-xs text-muted-foreground">Trend</span>
              </div>
              <p className="text-sm font-bold text-[#10b981]">Bullish</p>
            </div>
            <div className="rounded-xl bg-primary/10 border border-primary/20 p-3">
              <div className="flex items-center gap-1.5 mb-1">
                <Shield className="w-3.5 h-3.5 text-primary" />
                <span className="text-xs text-muted-foreground">Confidence</span>
              </div>
              <p className="text-sm font-bold text-primary">82%</p>
            </div>
            <div className="rounded-xl bg-[#10b981]/10 border border-[#10b981]/20 p-3">
              <div className="flex items-center gap-1.5 mb-1">
                <Target className="w-3.5 h-3.5 text-[#10b981]" />
                <span className="text-xs text-muted-foreground">Support</span>
              </div>
              <p className="text-sm font-mono font-bold text-foreground">$102,000</p>
            </div>
            <div className="rounded-xl bg-destructive/10 border border-destructive/20 p-3">
              <div className="flex items-center gap-1.5 mb-1">
                <Target className="w-3.5 h-3.5 text-destructive" />
                <span className="text-xs text-muted-foreground">Resistance</span>
              </div>
              <p className="text-sm font-mono font-bold text-foreground">$109,000</p>
            </div>
          </div>
        </div>

        {/* AI Summary */}
        <div className="rounded-xl bg-accent/50 border border-border p-3">
          <p className="text-xs text-muted-foreground leading-relaxed">
            <span className="text-foreground font-semibold">AI Summary: </span>
            BTC is exhibiting strong bullish momentum following a successful retest of the $102K support zone. On-chain data shows accumulation by long-term holders while exchange outflows remain elevated — a historically bullish signal. The path of least resistance appears upward toward the $109K resistance level, with a potential breakout targeting new all-time highs above $115K if macro conditions remain favorable.
          </p>
        </div>
      </div>
    </div>
  )
}
