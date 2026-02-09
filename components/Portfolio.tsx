'use client';

import { useState, useEffect } from 'react';
import { Wallet, TrendingUp, AlertTriangle, ArrowUpRight, ArrowDownRight, Droplets } from 'lucide-react';

interface Position {
  poolId: string;
  poolName: string;
  tokenAAmount: number;
  tokenBAmount: number;
  currentValue: number;
  initialValue: number;
  feesEarned: number;
  ilLoss: number;
  netReturn: number;
}

export function Portfolio() {
  const [positions, setPositions] = useState<Position[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading portfolio data
    setTimeout(() => {
      setPositions([
        { poolId: 'pool-1', poolName: 'SUI/USDC', tokenAAmount: 150, tokenBAmount: 375, currentValue: 750, initialValue: 700, feesEarned: 18.5, ilLoss: -8.2, netReturn: 10.3 },
        { poolId: 'pool-2', poolName: 'CETUS/SUI', tokenAAmount: 1200, tokenBAmount: 85, currentValue: 650, initialValue: 600, feesEarned: 22.8, ilLoss: -15.5, netReturn: 7.3 },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const totalValue = positions.reduce((acc, pos) => acc + pos.currentValue, 0);
  const totalReturn = positions.reduce((acc, pos) => acc + pos.netReturn, 0);
  const totalFees = positions.reduce((acc, pos) => acc + pos.feesEarned, 0);
  const totalIL = positions.reduce((acc, pos) => acc + pos.ilLoss, 0);

  return (
    <div className="space-y-6">
      {loading ? (
        <div className="text-center py-12 text-gray-400">
          <div className="animate-spin w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full mx-auto mb-4" />
          Loading portfolio...
        </div>
      ) : positions.length === 0 ? (
        <div className="text-center py-12 bg-gray-800/30 rounded-xl border border-gray-700">
          <Wallet className="w-12 h-12 text-gray-500 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-white mb-2">No Active Positions</h3>
          <p className="text-gray-400 mb-4">Start earning yields by adding liquidity to Cetus pools</p>
        </div>
      ) : (
        <>
          {/* Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
              <div className="flex items-center gap-3 mb-2">
                <Wallet className="w-5 h-5 text-blue-400" />
                <span className="text-sm text-gray-400">Total Value</span>
              </div>
              <p className="text-2xl font-bold text-white">{totalValue.toFixed(2)} SUI</p>
            </div>

            <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp className="w-5 h-5 text-green-400" />
                <span className="text-sm text-gray-400">Net Return</span>
              </div>
              <p className={`text-2xl font-bold ${totalReturn >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {totalReturn >= 0 ? '+' : ''}{totalReturn.toFixed(2)} SUI
              </p>
            </div>

            <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
              <div className="flex items-center gap-3 mb-2">
                <Droplets className="w-5 h-5 text-purple-400" />
                <span className="text-sm text-gray-400">Fees Earned</span>
              </div>
              <p className="text-2xl font-bold text-purple-400">{totalFees.toFixed(2)} SUI</p>
            </div>

            <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
              <div className="flex items-center gap-3 mb-2">
                <AlertTriangle className="w-5 h-5 text-yellow-400" />
                <span className="text-sm text-gray-400">IL Impact</span>
              </div>
              <p className="text-2xl font-bold text-yellow-400">{totalIL.toFixed(2)} SUI</p>
            </div>
          </div>

          {/* Positions */}
          <div className="bg-gray-800/30 rounded-xl border border-gray-700 p-6">
            <h3 className="text-lg font-bold text-white mb-4">Active Positions</h3>
            <div className="space-y-4">
              {positions.map((pos) => (
                <div key={pos.poolId} className="bg-gray-900/30 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                        <span className="text-blue-400 font-bold text-sm">{pos.poolName[0]}</span>
                      </div>
                      <div>
                        <p className="font-medium text-white">{pos.poolName}</p>
                        <p className="text-xs text-gray-400">Current APY: 35%</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-white">{pos.currentValue.toFixed(2)} SUI</p>
                      <p className={`text-sm flex items-center justify-end gap-1 ${pos.netReturn >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {pos.netReturn >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                        {pos.netReturn >= 0 ? '+' : ''}{pos.netReturn.toFixed(2)} SUI
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="bg-gray-800/50 rounded-lg p-2">
                      <p className="text-gray-400">Fees</p>
                      <p className="text-green-400 font-medium">+{pos.feesEarned.toFixed(2)}</p>
                    </div>
                    <div className="bg-gray-800/50 rounded-lg p-2">
                      <p className="text-gray-400">IL</p>
                      <p className="text-yellow-400 font-medium">{pos.ilLoss.toFixed(2)}</p>
                    </div>
                    <div className="bg-gray-800/50 rounded-lg p-2">
                      <p className="text-gray-400">Net</p>
                      <p className={`font-medium ${pos.netReturn >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {pos.netReturn >= 0 ? '+' : ''}{pos.netReturn.toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Comparison */}
          <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl p-6 border border-blue-500/20">
            <h3 className="text-lg font-bold text-white mb-4">Performance vs HODL</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <p className="text-sm text-gray-400 mb-1">If HODL SUI</p>
                <p className="text-xl font-bold text-gray-300">{(totalValue - totalReturn).toFixed(2)} SUI</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-400 mb-1">With YieldMax</p>
                <p className="text-xl font-bold text-green-400">{totalValue.toFixed(2)} SUI</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-400 mb-1">Extra Profit</p>
                <p className="text-xl font-bold text-blue-400">+{totalReturn.toFixed(2)} SUI</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-400 mb-1">Improvement</p>
                <p className="text-xl font-bold text-purple-400">+{((totalReturn / (totalValue - totalReturn)) * 100).toFixed(2)}%</p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}