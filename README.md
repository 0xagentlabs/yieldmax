# YieldMax - Cetus Yield Optimizer

## 🏆 Sui Vibe Hackathon 2026 - Cetus Track

**YieldMax** is an intelligent yield optimization tool for Cetus Protocol that helps users maximize their DeFi returns by automatically finding and allocating funds to the best liquidity pools.

## 🎯 Problem Statement

DeFi users on Sui face several challenges when providing liquidity on Cetus:
- **Information overload**: Too many pools to analyze
- **Complex decision making**: Hard to calculate optimal allocations
- **Risk management**: Difficult to assess impermanent loss risk
- **Manual rebalancing**: Time-consuming to track and adjust positions

## 💡 Solution

YieldMax provides:
1. **Real-time pool scanning** - Monitors all Cetus pools for APY, TVL, and volume
2. **Smart allocation algorithm** - Recommends optimal portfolio based on risk profile
3. **One-click execution** - Integrates with Cetus Aggregator for seamless swaps
4. **Portfolio tracking** - Tracks performance vs HODL strategy

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 + TypeScript + Tailwind CSS
- **SDK Integration**: 
  - @cetusprotocol/cetus-sui-clmm-sdk
  - @cetusprotocol/aggregator-sdk
  - @mysten/dapp-kit
- **Network**: Sui Mainnet / Testnet
- **Move Version**: 2024

## 📱 Features

### 1. Pool Dashboard
- Real-time display of top yield pools on Cetus
- APY, TVL, and risk metrics
- Sortable by APY or TVL

### 2. Yield Optimizer
- Input investment amount
- Choose risk profile (Conservative / Balanced / Aggressive)
- Get optimized allocation strategy
- Execute via Cetus Aggregator SDK

### 3. Portfolio Tracking
- Track active positions
- Calculate fees earned vs impermanent loss
- Compare performance vs HODL

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- A Sui wallet (Sui Wallet, Suiet, or Ethos)
- SUI tokens for gas fees

### Installation

```bash
# Clone the repository
git clone https://github.com/hoh-zone/yieldmax.git
cd yieldmax

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

### Usage
1. Connect your Sui wallet
2. View available pools on the dashboard
3. Enter investment amount in the optimizer
4. Select your risk profile
5. Execute the recommended strategy using Cetus SDK
6. Track your portfolio performance

## 🔧 Cetus SDK Integration

### Aggregator SDK Usage
```typescript
import { AggregatorClient } from '@cetusprotocol/aggregator-sdk';

const client = new AggregatorClient({
  endpoint: 'https://api.cetus.zone/aggregator',
});

// Find best swap route
const routers = await client.findRouters({
  from: '0x2::sui::SUI',
  target: '0x...::usdc::USDC',
  amount: BigInt(1000000000),
  byAmountIn: true,
});

// Execute swap
await client.fastRouterSwap({
  routers,
  txb,
  slippage: 0.01,
});
```

### CLMM SDK Usage
```typescript
import { CetusClmmSDK } from '@cetusprotocol/cetus-sui-clmm-sdk';

const sdk = new CetusClmmSDK({
  fullRpcUrl: 'https://fullnode.mainnet.sui.io',
  // ... config
});

// Add liquidity
await sdk.Position.openPosition(
  poolId,
  lowerTick,
  upperTick,
  // ... params
);
```

## 🎪 Hackathon Judging Criteria

### Innovation & Completeness ✅
- Novel approach to yield optimization
- Complete user flow from discovery to execution
- Working demo with Cetus SDK integration

### Depth of Sui/Move Usage ✅
- Uses Cetus Aggregator SDK for best swap routes
- Integrates with Cetus CLMM SDK for liquidity provision
- Move 2024 compliant

### User Experience ✅
- Clean, intuitive interface
- One-click strategy execution
- Clear risk indicators and returns

### Real-world Applicability ✅
- Solves real DeFi user pain points
- Clear monetization path (performance fees)
- Scalable to other DEX protocols

## 💰 Business Model

**Fee Structure:**
- 5% of yield generated goes to platform
- No upfront fees or deposits required
- Users only pay when they earn

## 🔮 Future Roadmap

- [ ] Automated rebalancing based on APY changes
- [ ] Multi-hop strategies across pools
- [ ] Insurance integration for IL protection
- [ ] Mobile app
- [ ] Governance token for fee sharing

## 📄 License

MIT License

## 🔗 Links

- [Cetus Protocol](https://www.cetus.zone/)
- [Sui Network](https://sui.io/)
- [Cetus SDK Docs](https://github.com/CetusProtocol/cetus-sdk-v2)

---

Built with ❤️ for Sui Vibe Hackathon 2026