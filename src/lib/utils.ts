export function formatCurrency(value?: number, currency = 'INR') {
  if (typeof value !== 'number' || Number.isNaN(value)) return '—';

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatNumber(value?: number, maximumFractionDigits = 2) {
  if (typeof value !== 'number' || Number.isNaN(value)) return '—';

  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits,
  }).format(value);
}

export function uniqueCount(values: string[]) {
  return new Set(values.filter(Boolean)).size;
}

export function todayIso() {
  return new Date().toISOString();
}

export function calculateProfitLoss(purchasePrice?: number, estimatedValue?: number) {
  if (typeof purchasePrice !== 'number' || typeof estimatedValue !== 'number') {
    return undefined;
  }

  return estimatedValue - purchasePrice;
}