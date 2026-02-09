'use client';

import { useState } from 'react';
import { ConnectButton } from '@mysten/dapp-kit';
import { PoolDashboard } from '@/components/PoolDashboard';
import { YieldOptimizer } from '@/components/YieldOptimizer';
import { Portfolio } from '@/components/Portfolio';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'optimize' | 'portfolio'>('dashboard');

  return (
    <main className="min-h-screen p-4 md:p-8">
      {/* Header */}
      <header className="max-w-7xl mx-auto mb-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              YieldMax
            </h1>
            <p className="text-gray-400 mt-1">
              Intelligent yield optimization for Cetus Protocol
            </p>
            <p className="text-xs text-blue-400 mt-1">
              Powered by Cetus Aggregator SDK + CLMM SDK
            </p>
          </div>
          <ConnectButton />
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto mb-6">
        <div className="flex space-x-1 bg-gray-800/50 p-1 rounded-xl">
          {[
            { id: 'dashboard', label: '📊 Pool Dashboard', icon: '' },
            { id: 'optimize', label: '🚀 Yield Optimizer', icon: '' },
            { id: 'portfolio', label: '💼 Portfolio', icon: '' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white shadow'
                  : 'text-gray-400 hover:bg-gray-700 hover:text-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto">
        {activeTab === 'dashboard' && <PoolDashboard />}
        {activeTab === 'optimize' && <YieldOptimizer />}
        {activeTab === 'portfolio' && <Portfolio />}
      </div>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
        <p>Built for Sui Vibe Hackathon 2026 · Powered by Cetus Protocol</p>
        <p className="mt-2 text-xs">⚠️ This is a demo project for hackathon purposes</p>
        <div className="flex justify-center gap-4 mt-4 text-xs">
          <span className="text-blue-400">Aggregator SDK</span>
          <span className="text-blue-400">CLMM SDK</span>
          <span className="text-blue-400">Move 2024</span>
        </div>
      </footer>
    </main>
  );
}