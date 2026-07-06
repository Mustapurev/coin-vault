import type { CoinRecord } from '../../types/coin';
import { calculateProfitLoss, formatCurrency } from '../../lib/utils';

interface CoinCardProps {
  coin: CoinRecord;
  onDelete: (id: string) => void;
}

export function CoinCard({ coin, onDelete }: CoinCardProps) {
  const profitLoss = calculateProfitLoss(coin.purchasePrice, coin.estimatedValue);

  return (
    <article className="rounded-3xl border border-amber-900/10 bg-white/75 p-5 shadow-sm shadow-stone-200/40">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-800/70">
            {coin.country} • {coin.year}
          </p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-stone-900">
            {coin.title}
          </h3>
          <p className="mt-1 text-sm text-stone-600">
            {coin.denomination} · {coin.metal} · {coin.grade}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onDelete(coin.id)}
          className="rounded-full border border-stone-300 px-3 py-1.5 text-sm text-stone-600 transition hover:border-red-300 hover:text-red-600"
        >
          Delete
        </button>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-stone-100/80 p-3">
          <p className="text-xs uppercase tracking-[0.2em] text-stone-500">
            Purchase
          </p>
          <p className="mt-1 text-lg font-medium text-stone-900">
            {formatCurrency(coin.purchasePrice)}
          </p>
        </div>

        <div className="rounded-2xl bg-amber-50 p-3">
          <p className="text-xs uppercase tracking-[0.2em] text-amber-700/70">
            Estimated
          </p>
          <p className="mt-1 text-lg font-medium text-stone-900">
            {formatCurrency(coin.estimatedValue)}
          </p>
        </div>

        <div
          className={`rounded-2xl p-3 ${
            typeof profitLoss === 'number'
              ? profitLoss >= 0
                ? 'bg-green-50'
                : 'bg-red-50'
              : 'bg-stone-100/80'
          }`}
        >
          <p className="text-xs uppercase tracking-[0.2em] text-stone-500">
            Profit/Loss
          </p>
          <p
            className={`mt-1 text-lg font-medium ${
              typeof profitLoss === 'number'
                ? profitLoss >= 0
                  ? 'text-green-700'
                  : 'text-red-700'
                : 'text-stone-900'
            }`}
          >
            {typeof profitLoss === 'number' ? formatCurrency(profitLoss) : '—'}
          </p>
        </div>
      </div>

      {coin.notes ? (
        <p className="mt-4 text-sm leading-6 text-stone-600">{coin.notes}</p>
      ) : null}
    </article>
  );
}