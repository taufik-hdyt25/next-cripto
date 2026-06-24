import Sidebar from '@/components/dashboard/Sidebar'
import TopNav from '@/components/dashboard/TopNav'
import HeroSection from '@/components/dashboard/HeroSection'
import MarketPerformance from '@/components/dashboard/MarketPerformance'
import MarketChart from '@/components/dashboard/MarketChart'
import WatchlistTable from '@/components/dashboard/WatchlistTable'
import LatestNews from '@/components/dashboard/LatestNews'
import AIInsight from '@/components/dashboard/AIInsight'
import PortfolioOverview from '@/components/dashboard/PortfolioOverview'
import PriceAlerts from '@/components/dashboard/PriceAlerts'
import FearGreedGauge from '@/components/dashboard/FearGreedGauge'
import DashboardFooter from '@/components/dashboard/DashboardFooter'

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar — hidden on mobile */}
      <div className="hidden md:flex">
        <Sidebar />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopNav />

        <main className="flex-1 overflow-y-auto px-4 md:px-6 py-5 space-y-5">
          {/* Hero */}
          <HeroSection />

          {/* Row 1: Market performance + Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <MarketPerformance />
            <MarketChart />
          </div>

          {/* Row 2: Watchlist full width */}
          <WatchlistTable />

          {/* Row 3: News + AI Insight */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
            <div className="lg:col-span-3">
              <LatestNews />
            </div>
            <div className="lg:col-span-2">
              <AIInsight />
            </div>
          </div>

          {/* Row 4: Portfolio + Alerts + Fear & Greed */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <PortfolioOverview />
            <PriceAlerts />
            <FearGreedGauge />
          </div>
        </main>

        <DashboardFooter />
      </div>
    </div>
  )
}
