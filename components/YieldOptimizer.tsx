'use client';

import { useState } from 'react';
import { Wallet, TrendingUp, Shield, Zap, ArrowRight } from 'lucide-react';
import { useCetusAggregator } from '@/hooks/useCetusAggregator';
import { useCetusPools } from '@/hooks/useCetusPools';

export function YieldOptimizer() {
  const [amount, setAmount] = useState<string>('1000');
  const [riskProfile, setRiskProfile] = useState<'conservative' | 'balanced' | 'aggressive'>('balanced');
  const [showResult, setShowResult] = useState(false);
  const { pools } = useCetusPools();
  const { findBestRoute, executeSwap, loading } = useCetusAggregator();

  const strategies = {
    conservative: [
      { poolId: 'pool-1', percentage: 50, expectedApy: 28.5 },
      { poolId: 'pool-3', percentage: 30, expectedApy: 8.2 },
      { poolId: 'pool-2', percentage: 20, expectedApy: 42.3 },
    ],
    balanced: [
      { poolId: 'pool-1', percentage: 40, expectedApy: 28.5 },
      { poolId: 'pool-2', percentage: 35, expectedApy: 42.3 },
      { poolId: 'pool-3', percentage: 25, expectedApy: 8.2 },
    ],
    aggressive: [
      { poolId: 'pool-4', percentage: 40, expectedApy: 52.1 },
      { poolId: 'pool-2', percentage: 35, expectedApy: 42.3 },
      { poolId: 'pool-8', percentage: 25, expectedApy: 68.4 },
    ],
  };

  const handleOptimize = () => {
    setShowResult(true);
  };

  const handleExecute = async () => {
    // This would integrate with Cetus Aggregator SDK
    // 1. Find best route for swap
    // 2. Execute swap via Cetus Aggregator
    // 3. Add liquidity via Cetus CLMM SDK
    alert('This would execute the strategy using Cetus SDK. Demo mode for hackathon.');
  };

  const getPoolName = (poolId: string) => {
    return pools.find(p => p.id === poolId)?.name || poolId;
  };

  const getRiskInfo = (profile: string) => {
    switch (profile) {
      case 'conservative':
        return { label: 'Conservative', color: 'text-green-400', bg: 'bg-green-400/10', desc: 'Focus on stable pools. Expected APY: 15-25%' };
      case 'balanced':
        return { label: 'Balanced', color: 'text-yellow-400', bg: 'bg-yellow-400/10', desc: 'Mix of stable and growth. Expected APY: 25-40%' };
      case 'aggressive':
        return { label: 'Aggressive', color: 'text-red-400', bg: 'bg-red-400/10', desc: 'High-yield pools. Expected APY: 40-70%' };
      default:
        return { label: '', color: '', bg: '', desc: '' };
    }
  };

  const config = (() => {
    const numAmount = parseFloat(amount) || 0;
    const allocation = strategies[riskProfile];
    const expectedReturn = allocation.reduce((acc, curr) => acc + (curr.percentage / 100) * curr.expectedApy, 0);
    return { amount: numAmount, allocation, expectedReturn, expectedIl: riskProfile === 'conservative' ? 2 : riskProfile === 'balanced' ? 4 : 8 };
  })();

  const riskInfo = getRiskInfo(riskProfile);

  return (
    <div className="space-y-6">
      <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
        <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
          <Wallet className="w-5 h-5 text-blue-400" />
          Investment Configuration
        </h2>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-300 mb-2">Investment Amount (SUI)</label>
          <div className="relative">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter amount..."
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">SUI</span>
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-300 mb-3">Risk Profile</label>
          <div className="grid grid-cols-3 gap-3">
            {(['conservative', 'balanced', 'aggressive'] as const).map((profile) => (
              <button
                key={profile}
                onClick={() => setRiskProfile(profile)}
                className={`p-4 rounded-xl border transition-all ${
                  riskProfile === profile ? 'border-blue-500 bg-blue-500/10' : 'border-gray-600 bg-gray-800/30 hover:border-gray-500'
                }`}
              >
                <div className="text-center">
                  {profile === 'conservative' && <Shield className="w-6 h-6 mx-auto mb-2 text-green-400" />}
                  {profile === 'balanced' && <TrendingUp className="w-6 h-6 mx-auto mb-2 text-yellow-400" />}
                  {profile === 'aggressive' && <Zap className="w-6 h-6 mx-auto mb-2 text-red-400" />}
                  <p className="text-sm font-medium capitalize text-white">{profile}</p>
                </div>
              </button>
            ))}
          </div>
          <div className={`mt-3 p-3 rounded-lg ${riskInfo.bg}`}>
            <p className={`text-sm font-medium ${riskInfo.color}`}>{riskInfo.label}</p>
            <p className="text-sm text-gray-300 mt-1">{riskInfo.desc}</p>
          </div>
        </div>

        <button
          onClick={handleOptimize}
          className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2"
        >
          <Zap className="w-5 h-5" />
          Generate Optimal Strategy
        </button>
      </div>

      {showResult && (
        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-green-400" />
            Optimized Strategy
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-gray-900/50 rounded-xl p-4 border border-gray-700">
              <p className="text-sm text-gray-400">Expected APY</p>
              <p className="text-2xl font-bold text-green-400">{config.expectedReturn.toFixed(1)}%</p>
            </div>
            <div className="bg-gray-900/50 rounded-xl p-4 border border-gray-700">
              <p className="text-sm text-gray-400">Est. Annual Return</p>
              <p className="text-2xl font-bold text-blue-400">{((config.amount * config.expectedReturn) / 100).toFixed(2)} SUI</p>
            </div>
            <div className="bg-gray-900/50 rounded-xl p-4 border border-gray-700">
              <p className="text-sm text-gray-400">Est. IL Risk</p>
              <p className="text-2xl font-bold text-yellow-400">{config.expectedIl}%</p>
            </div>
          </div>

          <div className="mb-6">
            <h4 className="text-sm font-medium text-gray-300 mb-4">Recommended Allocation</h4>
            <div className="space-y-3">
              {config.allocation.map((item, index) => {
                const pool = pools.find(p => p.id === item.poolId);
                const amt = (config.amount * item.percentage) / 100;
                return (
                  <div key={item.poolId} className="flex items-center gap-4 bg-gray-900/30 rounded-xl p-4">
                    <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold">{index + 1}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-medium text-white">{getPoolName(item.poolId)}</p>
                        <p className="text-sm font-bold text-blue-400">{item.percentage}%</p>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-400">
                        <span>{amt.toFixed(2)} SUI</span>
                        <span>•</span>
                        <span className="text-green-400">APY: {item.expectedApy}%</span>
                        <span>•</span>
                        <span className="text-yellow-400">Risk: {pool?.risk}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex gap-4">
            <button 
              onClick={handleExecute}
              disabled={loading}
              className="flex-1 py-3 bg-green-600 hover:bg-green-500 disabled:bg-gray-600 text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              {loading ? 'Executing...' : 'Execute Strategy'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-gray-500 mt-4 text-center">
            This will use Cetus Aggregator SDK to find best swap routes and Cetus CLMM SDK to add liquidity.
          </p>
        </div>
      )}
    </div>
  );
}