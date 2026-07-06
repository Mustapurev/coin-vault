import { CoinCard } from '../components/coins/CoinCard';
import { StatCard } from '../components/dashboard/StatCard';
import { useCoins } from '../hooks/useCoins';
import { formatCurrency } from '../lib/utils';

export function DashboardPage() {
  const { coins, stats, removeCoin } = useCoins();

  return (
    <main className="min-h-screen bg-[#f6f1e7] px-4 py-8 text-stone-900 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <section className="rounded-[2rem] border border-amber-900/10 bg-[#f8f4ec] p-6 shadow-sm shadow-amber-950/5 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-800/70">
            Coin Vault
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-stone-900 sm:text-5xl">
            Personal coin collection catalog
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-stone-600">
            Track your collection, review estimated value, and keep notes for each
            coin in one calm, collector-friendly dashboard.
          </p>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Total coins" value={String(stats.totalCoins)} />
          <StatCard label="Countries" value={String(stats.totalCountries)} />
          <StatCard
            label="Purchase value"
            value={formatCurrency(stats.totalPurchaseValue)}
          />
          <StatCard
            label="Estimated value"
            value={formatCurrency(stats.totalEstimatedValue)}
          />
        </section>

        <section className="grid gap-4 lg:grid-cols-2">
          {coins.map((coin) => (
            <CoinCard key={coin.id} coin={coin} onDelete={removeCoin} />
          ))}
        </section>
      </div>
    </main>
  );
}