// lib/api/crypto.ts

export async function getMarketOverview() {
  const res = await fetch("https://api.coingecko.com/api/v3/global", {
    next: { revalidate: 60 },
  });

  return res.json();
}
