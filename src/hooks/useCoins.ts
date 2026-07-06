import { useEffect, useMemo, useState } from 'react';
import type { CoinRecord, CollectionStats } from '../types/coin';
import { createSampleCoins, loadCoins, saveCoins } from '../lib/storage';

export function useCoins() {
  const [coins, setCoins] = useState<CoinRecord[]>(() => {
    const stored = loadCoins();
    return stored.length ? stored : createSampleCoins();
  });

  useEffect(() => {
    saveCoins(coins);
  }, [coins]);

  const stats = useMemo<CollectionStats & { totalProfitLoss: number }>(() => {
    const totalCoins = coins.length;
    const totalCountries = new Set(coins.map((coin) => coin.country)).size;
    const totalEstimatedValue = coins.reduce(
      (sum, coin) => sum + (coin.estimatedValue ?? 0),
      0,
    );
    const totalPurchaseValue = coins.reduce(
      (sum, coin) => sum + (coin.purchasePrice ?? 0),
      0,
    );

    return {
      totalCoins,
      totalCountries,
      totalEstimatedValue,
      totalPurchaseValue,
      totalProfitLoss: totalEstimatedValue - totalPurchaseValue,
    };
  }, [coins]);

  function addCoin(coin: CoinRecord) {
    setCoins((current) => [coin, ...current]);
  }

  function removeCoin(id: string) {
    setCoins((current) => current.filter((coin) => coin.id !== id));
  }

  return {
    coins,
    stats,
    addCoin,
    removeCoin,
  };
}