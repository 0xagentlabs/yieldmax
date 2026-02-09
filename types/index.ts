export interface Pool {
  id: string;
  name: string;
  tokenA: string;
  tokenB: string;
  fee: number;
  apy: number;
  tvl: number;
  volume24h: number;
  risk: 'low' | 'medium' | 'high';
}