
import { CoinData } from './types';

export const SUPPORTED_COINS: CoinData[] = [
  {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    algorithm: 'SHA-256',
    priceUsd: 68500,
    networkDifficulty: '83.95 T',
    color: '#F7931A'
  },
  {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    algorithm: 'Ethash',
    priceUsd: 3450,
    networkDifficulty: '12.45 P',
    color: '#627EEA'
  },
  {
    id: 'monero',
    name: 'Monero',
    symbol: 'XMR',
    algorithm: 'RandomX',
    priceUsd: 145,
    networkDifficulty: '320.1 G',
    color: '#FF6600'
  },
  {
    id: 'dogecoin',
    name: 'Dogecoin',
    symbol: 'DOGE',
    algorithm: 'Scrypt',
    priceUsd: 0.16,
    networkDifficulty: '14.2 M',
    color: '#C2A633'
  }
];

export const INITIAL_STATS = {
  hashRate: 0,
  acceptedShares: 0,
  rejectedShares: 0,
  currentBalance: 0,
  uptime: 0
};
