export default function DashboardFooter() {
  const links = ['Terms', 'Privacy', 'Contact', 'API']
  return (
    <footer className="border-t border-border py-4 px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
      <p className="text-xs text-muted-foreground">
        © 2026 NexusTrade. All market data is for informational purposes only.
      </p>
      <div className="flex items-center gap-4">
        {links.map(l => (
          <a key={l} href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
            {l}
          </a>
        ))}
      </div>
    </footer>
  )
}
