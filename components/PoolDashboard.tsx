'use client';

import { TrendingUp, Droplets, AlertCircle } from 'lucide-react';
import { useCetusPools } from '@/hooks/useCetusPools';

export function PoolDashboard() {
  const { pools, loading, error } = useCetusPools();

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'text-green-400 bg-green-400/10';
      case 'medium': return 'text-yellow-400 bg-yellow-400/10';
      case 'high': return 'text-red-400 bg-red-400/10';
      default: return 'text-gray-400 bg-gray-400/10';
    }
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full mx-auto mb-4" />
        <p className="text-gray-400">Loading pools from Cetus...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12 text-red-400">
        <AlertCircle className="w-12 h-12 mx-auto mb-4" />
        <p>{error}</p>
      </div>
    );
  }

  const sortedPools = [...pools].sort((a, b) => b.apy - a.apy);
  const highestApy = Math.max(...pools.map(p => p.apy));
  const avgApy = pools.reduce((a, b) => a + b.apy, 0) / pools.length;
  const totalTvl = pools.reduce((a, b) => a + b.tvl, 0);

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-500/10 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Highest APY</p>
              <p className="text-2xl font-bold text-green-400">{highestApy.toFixed(1)}%</p>
            </div>
          </div>
        </div>

        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-purple-500/10 rounded-lg">
              <Droplets className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Total Pools</p>
              <p className="text-2xl font-bold text-white">{pools.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-orange-500/10 rounded-lg">
              <AlertCircle className="w-6 h-6 text-orange-400" />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Avg APY</p>
              <p className="text-2xl font-bold text-white">{avgApy.toFixed(1)}%</p>
            </div>
          </div>
        </div>

        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-500/10 rounded-lg">
              <Droplets className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Total TVL</p>
              <p className="text-2xl font-bold text-white">${(totalTvl / 1e6).toFixed(1)}M</p>
            </div>
          </div>
        </div>
      </div>

      {/* Pool Table */}
      <div className="bg-gray-800/30 rounded-xl border border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-800/50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">Pool</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">APY</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">TVL</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">24h Volume</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">Risk</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {sortedPools.map((pool, index) => (
                <tr key={pool.id} className="hover:bg-gray-800/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <span className="text-gray-500 text-sm">#{index + 1}</span>
                      <div>
                        <p className="font-medium text-white">{pool.name}</p>
                        <p className="text-sm text-gray-400">{pool.fee}% fee tier</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-green-400 font-bold">{pool.apy.toFixed(1)}%</span>
                  </td>
                  <td className="px-6 py-4 text-gray-300">
                    ${(pool.tvl / 1_000_000).toFixed(2)}M
                  </td>
                  <td className="px-6 py-4 text-gray-300">
                    ${(pool.volume24h / 1_000_000).toFixed(2)}M
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskColor(pool.risk)}`}>
                      {pool.risk}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors">
                      Add Liquidity
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Info */}
      <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 flex gap-3">
        <AlertCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
        <div className="text-sm text-blue-200">
          <p className="font-medium text-blue-300 mb-1">Powered by Cetus SDK</p>
          <p>Using @cetusprotocol/cetus-sui-clmm-sdk and @cetusprotocol/aggregator-sdk to fetch real-time pool data and find optimal swap routes.</p>
        </div>
      </div>
    </div>
  );
}