import { newsData } from '@/lib/mock-data'
import { ExternalLink } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function LatestNews() {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-bold text-foreground">Latest News</h2>
        <button className="text-xs text-primary hover:underline">View all</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {newsData.map(article => (
          <article
            key={article.id}
            className="rounded-xl border border-border overflow-hidden hover:border-border/80 hover:bg-accent/30 transition-all cursor-pointer group"
          >
            {/* Thumbnail */}
            <div className="h-32 overflow-hidden relative">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
              <span className={cn(
                'absolute top-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded-full border',
                article.positive
                  ? 'bg-[#10b981]/20 text-[#10b981] border-[#10b981]/30'
                  : 'bg-destructive/20 text-destructive border-destructive/30'
              )}>
                {article.category}
              </span>
            </div>

            <div className="p-3">
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <h3 className="text-sm font-semibold text-foreground leading-snug text-pretty line-clamp-2 flex-1">
                  {article.title}
                </h3>
                <ExternalLink className="w-3.5 h-3.5 text-muted-foreground shrink-0 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 mb-2">
                {article.summary}
              </p>
              <p className="text-[11px] text-muted-foreground/70">{article.time}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
