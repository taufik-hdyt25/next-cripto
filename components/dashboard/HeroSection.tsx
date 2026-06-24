import { getMarketOverview } from "@/lib/api/crypto";
import { marketOverview } from "@/lib/mock-data";
import { TrendingUp, DollarSign, Activity, BarChart2 } from "lucide-react";

const stats = [
  {
    label: "Fear & Greed",
    value: `${marketOverview.fearGreedIndex} — ${marketOverview.fearGreedLabel}`,
    icon: Activity,
    color: "text-[#f59e0b]",
    bg: "bg-[#f59e0b]/10",
    border: "border-[#f59e0b]/20",
  },
  {
    label: "Total Market Cap",
    value: marketOverview.totalMarketCap,
    icon: DollarSign,
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/20",
  },
  {
    label: "24h Volume",
    value: marketOverview.volume24h,
    icon: TrendingUp,
    color: "text-[#10b981]",
    bg: "bg-[#10b981]/10",
    border: "border-[#10b981]/20",
  },
  {
    label: "BTC Dominance",
    value: marketOverview.btcDominance,
    icon: BarChart2,
    color: "text-[#f59e0b]",
    bg: "bg-[#f59e0b]/10",
    border: "border-[#f59e0b]/20",
  },
];

export default async function HeroSection() {
  const marketOverview = await getMarketOverview();

  return (
    <div className="glass rounded-2xl p-6 border border-border/60 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-primary/8 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-[#10b981]/6 blur-3xl pointer-events-none" />

      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground tracking-tight text-balance">
              Market Overview
            </h1>
            <p className="text-sm text-muted-foreground mt-1 leading-relaxed max-w-xl text-pretty">
              {marketOverview.summary}
            </p>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#10b981]/10 border border-[#10b981]/20 shrink-0 ml-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" />
            <span className="text-xs font-semibold text-[#10b981]">Live</span>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {stats.map(({ label, value, icon: Icon, color, bg, border }) => (
            <div
              key={label}
              className={`rounded-xl p-4 border ${border} ${bg} flex items-start gap-3 hover:scale-[1.02] transition-transform duration-200`}
            >
              <div
                className={`w-8 h-8 rounded-lg ${bg} border ${border} flex items-center justify-center shrink-0`}
              >
                <Icon className={`w-4 h-4 ${color}`} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-0.5">{label}</p>
                <p className={`text-sm font-bold ${color}`}>{value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
