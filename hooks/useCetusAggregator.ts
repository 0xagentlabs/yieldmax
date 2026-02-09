'use client';

import { useState, useCallback } from 'react';
import { AggregatorClient } from '@cetusprotocol/aggregator-sdk';
import { Transaction } from '@mysten/sui/transactions';
import { useWallet } from '@mysten/dapp-kit';

// Initialize Aggregator SDK
const initAggregator = () => {
  return new AggregatorClient({
    endpoint: 'https://api.cetus.zone/aggregator',
  });
};

export function useCetusAggregator() {
  const { signAndExecuteTransactionBlock } = useWallet();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Find best swap route using Cetus Aggregator
  const findBestRoute = useCallback(async (
    fromCoin: string,
    toCoin: string,
    amount: string,
    byAmountIn: boolean = true
  ) => {
    try {
      const client = initAggregator();
      const amountBN = BigInt(amount);
      
      const routers = await client.findRouters({
        from: fromCoin,
        target: toCoin,
        amount: amountBN,
        byAmountIn,
      });

      return routers;
    } catch (err) {
      setError('Failed to find swap route');
      return null;
    }
  }, []);

  // Execute swap using best route
  const executeSwap = useCallback(async (
    routers: any,
    slippage: number = 0.01
  ) => {
    try {
      setLoading(true);
      const client = initAggregator();
      const txb = new Transaction();

      await client.fastRouterSwap({
        routers,
        txb,
        slippage,
      });

      // Sign and execute
      const result = await signAndExecuteTransactionBlock({
        transactionBlock: txb,
      });

      setLoading(false);
      return result;
    } catch (err) {
      setLoading(false);
      setError('Failed to execute swap');
      return null;
    }
  }, [signAndExecuteTransactionBlock]);

  // Add liquidity to Cetus pool
  const addLiquidity = useCallback(async (
    poolId: string,
    coinTypeA: string,
    coinTypeB: string,
    amountA: string,
    amountB: string,
    slippage: number = 0.01
  ) => {
    try {
      setLoading(true);
      
      // This would use Cetus CLMM SDK in production
      // const sdk = new CetusClmmSDK({...});
      // const result = await sdk.Position.openPosition(...);
      
      console.log('Adding liquidity to pool:', poolId);
      console.log('Token A:', coinTypeA, amountA);
      console.log('Token B:', coinTypeB, amountB);
      
      setLoading(false);
      return { success: true };
    } catch (err) {
      setLoading(false);
      setError('Failed to add liquidity');
      return null;
    }
  }, []);

  return {
    findBestRoute,
    executeSwap,
    addLiquidity,
    loading,
    error,
  };
}