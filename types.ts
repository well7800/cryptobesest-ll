
export interface MiningStats {
  hashRate: number;
  acceptedShares: number;
  rejectedShares: number;
  currentBalance: number;
  uptime: number;
}

export interface CoinData {
  id: string;
  name: string;
  symbol: string;
  algorithm: string;
  priceUsd: number;
  networkDifficulty: string;
  color: string;
}

export interface HistoryPoint {
  time: string;
  hashrate: number;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
