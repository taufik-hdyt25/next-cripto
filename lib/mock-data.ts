export const marketOverview = {
  fearGreedIndex: 68,
  fearGreedLabel: 'Greed',
  totalMarketCap: '$2.94T',
  volume24h: '$148.6B',
  btcDominance: '54.2%',
  summary: 'Markets rallied strongly today led by large-cap tech and BTC reclaiming key resistance at $108K. Broad risk-on sentiment across crypto and equities.',
}

export const topGainers = [
  { symbol: 'SOL', name: 'Solana', price: '$182.40', change: '+8.74%', volume: '$6.2B', color: '#9945FF' },
  { symbol: 'AVAX', name: 'Avalanche', price: '$42.15', change: '+6.31%', volume: '$1.8B', color: '#E84142' },
  { symbol: 'LINK', name: 'Chainlink', price: '$18.92', change: '+5.88%', volume: '$980M', color: '#375BD2' },
  { symbol: 'AAPL', name: 'Apple Inc.', price: '$213.50', change: '+3.22%', volume: '$4.1B', color: '#555' },
  { symbol: 'NVDA', name: 'NVIDIA', price: '$138.70', change: '+2.95%', volume: '$8.3B', color: '#76B900' },
]

export const topLosers = [
  { symbol: 'DOGE', name: 'Dogecoin', price: '$0.1842', change: '-4.21%', volume: '$1.1B', color: '#C2A633' },
  { symbol: 'XRP', name: 'Ripple', price: '$0.5103', change: '-3.67%', volume: '$2.4B', color: '#00AAE4' },
  { symbol: 'META', name: 'Meta Platforms', price: '$492.20', change: '-2.11%', volume: '$3.9B', color: '#1877F2' },
  { symbol: 'TSLA', name: 'Tesla', price: '$248.60', change: '-1.84%', volume: '$5.7B', color: '#CC0000' },
  { symbol: 'ADA', name: 'Cardano', price: '$0.4420', change: '-1.52%', volume: '$440M', color: '#0033AD' },
]

export const mostActive = [
  { symbol: 'BTC', name: 'Bitcoin', price: '$108,420', change: '+1.34%', volume: '$42.8B', color: '#F7931A' },
  { symbol: 'ETH', name: 'Ethereum', price: '$3,842', change: '+2.17%', volume: '$18.4B', color: '#627EEA' },
  { symbol: 'SPY', name: 'S&P 500 ETF', price: '$528.40', change: '+0.82%', volume: '$22.1B', color: '#1A6EFF' },
  { symbol: 'QQQ', name: 'Nasdaq ETF', price: '$461.80', change: '+1.05%', volume: '$14.6B', color: '#2196F3' },
  { symbol: 'MSFT', name: 'Microsoft', price: '$436.90', change: '+0.74%', volume: '$9.2B', color: '#00BCF2' },
]

export const trending = [
  { symbol: 'PEPE', name: 'Pepe', price: '$0.00001842', change: '+22.4%', volume: '$890M', color: '#4CAF50' },
  { symbol: 'WIF', name: 'Dogwifhat', price: '$2.84', change: '+14.6%', volume: '$620M', color: '#FF9800' },
  { symbol: 'GME', name: 'GameStop', price: '$28.40', change: '+11.2%', volume: '$2.8B', color: '#9C27B0' },
  { symbol: 'ARM', name: 'ARM Holdings', price: '$142.60', change: '+7.8%', volume: '$1.4B', color: '#00BCD4' },
  { symbol: 'MSTR', name: 'MicroStrategy', price: '$1,840', change: '+6.4%', volume: '$3.2B', color: '#FF5722' },
]

// Sparkline data — 10 points each
export const sparklines: Record<string, number[]> = {
  SOL: [140, 148, 145, 152, 158, 165, 170, 174, 178, 182],
  AVAX: [35, 36, 38, 37, 39, 40, 41, 40, 42, 42],
  LINK: [16, 17, 17, 16, 17, 18, 18, 19, 19, 19],
  AAPL: [200, 202, 204, 206, 207, 209, 210, 211, 212, 214],
  NVDA: [128, 130, 132, 131, 133, 134, 135, 136, 137, 139],
  DOGE: [0.20, 0.19, 0.19, 0.18, 0.18, 0.19, 0.19, 0.18, 0.18, 0.18],
  XRP: [0.54, 0.53, 0.52, 0.52, 0.51, 0.51, 0.51, 0.51, 0.51, 0.51],
  META: [500, 498, 497, 498, 497, 496, 495, 494, 493, 492],
  TSLA: [260, 258, 255, 253, 252, 251, 250, 250, 249, 249],
  ADA: [0.46, 0.45, 0.45, 0.44, 0.44, 0.44, 0.44, 0.44, 0.44, 0.44],
  BTC: [100, 102, 104, 106, 107, 106, 107, 107, 108, 108],
  ETH: [3600, 3650, 3700, 3720, 3750, 3780, 3800, 3820, 3838, 3842],
  SPY: [520, 522, 523, 524, 525, 526, 527, 527, 528, 528],
  QQQ: [452, 453, 454, 455, 456, 458, 459, 460, 461, 462],
  MSFT: [430, 431, 432, 433, 434, 434, 435, 435, 436, 437],
  PEPE: [0.000012, 0.000013, 0.000014, 0.000015, 0.000015, 0.000016, 0.000016, 0.000017, 0.000018, 0.000018],
  WIF: [2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.65, 2.7, 2.78, 2.84],
  GME: [20, 21, 22, 23, 24, 25, 26, 27, 27, 28],
  ARM: [128, 130, 132, 134, 136, 137, 138, 139, 141, 143],
  MSTR: [1600, 1650, 1700, 1720, 1750, 1780, 1790, 1810, 1825, 1840],
}

export const watchlistData = [
  { symbol: 'BTC', name: 'Bitcoin', price: '$108,420', change: '+1.34%', isPos: true, volume: '$42.8B', marketCap: '$2.14T', color: '#F7931A' },
  { symbol: 'ETH', name: 'Ethereum', price: '$3,842', change: '+2.17%', isPos: true, volume: '$18.4B', marketCap: '$462B', color: '#627EEA' },
  { symbol: 'SOL', name: 'Solana', price: '$182.40', change: '+8.74%', isPos: true, volume: '$6.2B', marketCap: '$86B', color: '#9945FF' },
  { symbol: 'AAPL', name: 'Apple Inc.', price: '$213.50', change: '+3.22%', isPos: true, volume: '$4.1B', marketCap: '$3.31T', color: '#555' },
  { symbol: 'NVDA', name: 'NVIDIA', price: '$138.70', change: '+2.95%', isPos: true, volume: '$8.3B', marketCap: '$3.41T', color: '#76B900' },
  { symbol: 'TSLA', name: 'Tesla', price: '$248.60', change: '-1.84%', isPos: false, volume: '$5.7B', marketCap: '$794B', color: '#CC0000' },
  { symbol: 'XRP', name: 'Ripple', price: '$0.5103', change: '-3.67%', isPos: false, volume: '$2.4B', marketCap: '$28B', color: '#00AAE4' },
]

export const newsData = [
  {
    id: 1,
    category: 'Crypto',
    title: 'Bitcoin Reclaims $108K — Analysts Eye Six-Figure Territory',
    time: '12 min ago',
    summary: 'BTC broke through key resistance as institutional inflows surge to all-time highs, with ETF inflows topping $2B in a single day.',
    image: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=400&q=80',
    positive: true,
  },
  {
    id: 2,
    category: 'Stocks',
    title: 'NVIDIA Q2 Earnings Smash Estimates — Data Center Revenue Triples',
    time: '1h ago',
    summary: 'NVDA reports record $26.4B in revenue, driven entirely by AI infrastructure demand from hyperscalers and sovereign nations.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80',
    positive: true,
  },
  {
    id: 3,
    category: 'Markets',
    title: 'Fed Signals Rate Cut Pause Amid Sticky Inflation Data',
    time: '3h ago',
    summary: 'Minutes from the latest FOMC meeting suggest policymakers remain divided on the pace of future rate reductions.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&q=80',
    positive: false,
  },
  {
    id: 4,
    category: 'DeFi',
    title: 'Solana DEX Volume Hits Record $28B in 24 Hours',
    time: '5h ago',
    summary: 'Jupiter and Raydium lead the surge as memecoin season drives extraordinary activity on the Solana blockchain.',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&q=80',
    positive: true,
  },
]

export const portfolioData = {
  totalValue: '$284,620.40',
  todayProfit: '+$4,218.80',
  todayProfitPct: '+1.50%',
  totalProfit: '+$84,620.40',
  totalProfitPct: '+42.3%',
  roi: '42.3%',
  allocation: [
    { name: 'Bitcoin', value: 38, color: '#F7931A' },
    { name: 'Stocks', value: 28, color: '#3b82f6' },
    { name: 'Ethereum', value: 16, color: '#627EEA' },
    { name: 'Solana', value: 10, color: '#9945FF' },
    { name: 'Other', value: 8, color: '#6b7280' },
  ],
}

export const alertsData = [
  { asset: 'BTC', icon: '#F7931A', event: 'reached $110,000', time: '2h ago', type: 'up' },
  { asset: 'ETH', icon: '#627EEA', event: 'dropped below $2,900', time: '5h ago', type: 'down' },
  { asset: 'SOL', icon: '#9945FF', event: 'volume increased 45%', time: '8h ago', type: 'volume' },
  { asset: 'NVDA', icon: '#76B900', event: 'broke resistance at $135', time: '1d ago', type: 'up' },
  { asset: 'DOGE', icon: '#C2A633', event: 'fell 6% in 1 hour', time: '1d ago', type: 'down' },
]

// Chart data — 1D, 1W, 1M, 3M, 1Y for BTC
export const chartData: Record<string, { time: string; price: number; volume: number }[]> = {
  '1D': Array.from({ length: 24 }, (_, i) => ({
    time: `${String(i).padStart(2, '0')}:00`,
    price: 105000 + Math.sin(i * 0.4) * 2000 + i * 120 + Math.random() * 800,
    volume: 800 + Math.random() * 1200,
  })),
  '1W': Array.from({ length: 7 }, (_, i) => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    return {
      time: days[i],
      price: 100000 + i * 1200 + Math.random() * 2000,
      volume: 3000 + Math.random() * 3000,
    }
  }),
  '1M': Array.from({ length: 30 }, (_, i) => ({
    time: `Jun ${i + 1}`,
    price: 95000 + i * 420 + Math.sin(i * 0.3) * 3000 + Math.random() * 1500,
    volume: 2000 + Math.random() * 4000,
  })),
  '3M': Array.from({ length: 12 }, (_, i) => ({
    time: `Wk ${i + 1}`,
    price: 82000 + i * 2100 + Math.sin(i * 0.5) * 4000 + Math.random() * 2000,
    volume: 5000 + Math.random() * 6000,
  })),
  '1Y': Array.from({ length: 12 }, (_, i) => {
    const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
    return {
      time: months[i],
      price: 58000 + i * 4200 + Math.sin(i * 0.6) * 6000 + Math.random() * 3000,
      volume: 8000 + Math.random() * 10000,
    }
  }),
}

export const chartStats = {
  open: '$106,240',
  high: '$109,450',
  low: '$105,180',
  close: '$108,420',
  volume: '$42.8B',
}
