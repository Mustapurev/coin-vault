import { useMemo, useState } from 'react';
import { AddCoinForm } from '../components/coins/AddCoinForm';
import { CoinCard } from '../components/coins/CoinCard';
import { StatCard } from '../components/dashboard/StatCard';
import { useCoins } from '../hooks/useCoins';
import { formatCurrency } from '../lib/utils';
import type { CoinGrade, CoinMetal } from '../types/coin';

type SortOption = 'newest' | 'oldest' | 'value-high' | 'value-low' | 'title-az';

const metalOptions: Array<CoinMetal | 'All'> = [
  'All',
  'Copper',
  'Bronze',
  'Silver',
  'Gold',
  'Nickel',
  'Cupro-Nickel',
  'Brass',
  'Aluminium',
  'Steel',
  'Other',
];

const gradeOptions: Array<CoinGrade | 'All'> = [
  'All',
  'Raw',
  'VG',
  'F',
  'VF',
  'XF',
  'AU',
  'UNC',
  'Proof',
];

export function AppShell() {
  const { coins, stats, addCoin, removeCoin } = useCoins();
  const [search, setSearch] = useState('');
  const [metalFilter, setMetalFilter] = useState<CoinMetal | 'All'>('All');
  const [gradeFilter, setGradeFilter] = useState<CoinGrade | 'All'>('All');
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  const filteredCoins = useMemo(() => {
    const query = search.trim().toLowerCase();

    const result = coins.filter((coin) => {
      const matchesSearch =
        !query ||
        coin.title.toLowerCase().includes(query) ||
        coin.country.toLowerCase().includes(query) ||
        coin.denomination.toLowerCase().includes(query) ||
        String(coin.year).includes(query);

      const matchesMetal = metalFilter === 'All' || coin.metal === metalFilter;
      const matchesGrade = gradeFilter === 'All' || coin.grade === gradeFilter;

      return matchesSearch && matchesMetal && matchesGrade;
    });

    result.sort((a, b) => {
      switch (sortBy) {
        case 'oldest':
          return a.year - b.year;
        case 'value-high':
          return (b.estimatedValue ?? 0) - (a.estimatedValue ?? 0);
        case 'value-low':
          return (a.estimatedValue ?? 0) - (b.estimatedValue ?? 0);
        case 'title-az':
          return a.title.localeCompare(b.title);
        case 'newest':
        default:
          return b.year - a.year;
      }
    });

    return result;
  }, [coins, gradeFilter, metalFilter, search, sortBy]);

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

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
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
          <StatCard
            label="Profit / Loss"
            value={formatCurrency(stats.totalProfitLoss)}
            hint={stats.totalProfitLoss >= 0 ? 'Overall gain' : 'Overall loss'}
          />
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.1fr,0.9fr]">
          <AddCoinForm onAdd={addCoin} />

          <div className="grid gap-4 content-start">
            <section className="rounded-[2rem] border border-amber-900/10 bg-white/75 p-5 shadow-sm shadow-stone-200/40">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-800/70">
                Browse collection
              </p>

              <div className="mt-4 grid gap-3">
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search by title, country, denomination, or year"
                  className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-3 outline-none transition focus:border-amber-500"
                />

                <div className="grid gap-3 sm:grid-cols-3">
                  <select
                    value={metalFilter}
                    onChange={(event) =>
                      setMetalFilter(event.target.value as CoinMetal | 'All')
                    }
                    className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-3 outline-none transition focus:border-amber-500"
                  >
                    {metalOptions.map((option) => (
                      <option key={option} value={option}>
                        {option === 'All' ? 'All metals' : option}
                      </option>
                    ))}
                  </select>

                  <select
                    value={gradeFilter}
                    onChange={(event) =>
                      setGradeFilter(event.target.value as CoinGrade | 'All')
                    }
                    className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-3 outline-none transition focus:border-amber-500"
                  >
                    {gradeOptions.map((option) => (
                      <option key={option} value={option}>
                        {option === 'All' ? 'All grades' : option}
                      </option>
                    ))}
                  </select>

                  <select
                    value={sortBy}
                    onChange={(event) => setSortBy(event.target.value as SortOption)}
                    className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-3 outline-none transition focus:border-amber-500"
                  >
                    <option value="newest">Newest year</option>
                    <option value="oldest">Oldest year</option>
                    <option value="value-high">Highest estimated value</option>
                    <option value="value-low">Lowest estimated value</option>
                    <option value="title-az">Title A–Z</option>
                  </select>
                </div>
              </div>
            </section>

            {filteredCoins.length ? (
              <div className="grid gap-4 content-start">
                {filteredCoins.map((coin) => (
                  <CoinCard key={coin.id} coin={coin} onDelete={removeCoin} />
                ))}
              </div>
            ) : (
              <section className="rounded-[2rem] border border-dashed border-stone-300 bg-white/60 p-8 text-center shadow-sm shadow-stone-200/30">
                <h2 className="text-xl font-semibold text-stone-900">
                  No coins match your filters
                </h2>
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  Try changing the search text, metal filter, grade filter, or sort settings.
                </p>
              </section>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}