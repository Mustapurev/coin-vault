import type { CoinRecord } from '../types/coin';

const STORAGE_KEY = 'coin-vault-records';

export function loadCoins(): CoinRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw) as CoinRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCoins(coins: CoinRecord[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(coins));
}

export function createSampleCoins(): CoinRecord[] {
  const now = new Date().toISOString();

  return [
    {
      id: crypto.randomUUID(),
      title: 'Victoria One Rupee',
      country: 'India',
      denomination: '1 Rupee',
      year: 1862,
      mint: 'Calcutta',
      metal: 'Silver',
      grade: 'VF',
      purchasePrice: 2800,
      estimatedValue: 3500,
      acquiredOn: '2024-11-10',
      notes: 'Colonial silver issue with readable details.',
      tags: ['british india', 'silver', 'victoria'],
      images: {},
      createdAt: now,
      updatedAt: now,
    },
    {
      id: crypto.randomUUID(),
      title: 'Republic 50 Paise',
      country: 'India',
      denomination: '50 Paise',
      year: 1964,
      metal: 'Nickel',
      grade: 'AU',
      purchasePrice: 120,
      estimatedValue: 220,
      acquiredOn: '2025-01-15',
      notes: 'Early republic circulation coin.',
      tags: ['republic india', 'decimal'],
      images: {},
      createdAt: now,
      updatedAt: now,
    },
  ];
}