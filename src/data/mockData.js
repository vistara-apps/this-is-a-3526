export const mockStrategies = [
  {
    strategyId: 'aave-usdc-stable',
    name: 'Aave USDC Lending',
    description: 'Earn stable yields by supplying USDC to Aave V3. Low risk strategy with predictable returns and high liquidity.',
    tvl: 12400000,
    apr: 8.45,
    riskScore: 3,
    underlyingProtocols: ['Aave V3'],
    requiresPremium: false,
    tags: ['Stable', 'Low Risk', 'Lending'],
    performanceHistory: [
      { date: '2024-01', value: 7.8 },
      { date: '2024-02', value: 8.1 },
      { date: '2024-03', value: 8.5 },
      { date: '2024-04', value: 8.2 },
      { date: '2024-05', value: 8.7 },
      { date: '2024-06', value: 8.45 },
    ],
    tvlHistory: [
      { date: '2024-01', value: 8200000 },
      { date: '2024-02', value: 9800000 },
      { date: '2024-03', value: 11200000 },
      { date: '2024-04', value: 10800000 },
      { date: '2024-05', value: 12100000 },
      { date: '2024-06', value: 12400000 },
    ],
    riskDetails: {
      smartContract: 2,
      liquidation: 1,
      impermanentLoss: 1,
      protocol: 3
    }
  },
  {
    strategyId: 'compound-eth-leveraged',
    name: 'Leveraged ETH Strategy',
    description: 'Recursive lending strategy using ETH as collateral on Compound. Higher yields through leverage but increased liquidation risk.',
    tvl: 5600000,
    apr: 15.32,
    riskScore: 7,
    underlyingProtocols: ['Compound', 'Aave V3'],
    requiresPremium: true,
    requiredTier: 'optimizer',
    tags: ['Leveraged', 'High Yield', 'ETH'],
    performanceHistory: [
      { date: '2024-01', value: 12.5 },
      { date: '2024-02', value: 14.8 },
      { date: '2024-03', value: 16.2 },
      { date: '2024-04', value: 13.9 },
      { date: '2024-05', value: 15.8 },
      { date: '2024-06', value: 15.32 },
    ],
    riskDetails: {
      smartContract: 5,
      liquidation: 8,
      impermanentLoss: 3,
      protocol: 6
    }
  },
  {
    strategyId: 'curve-stableswap',
    name: 'Curve 3Pool LP',
    description: 'Provide liquidity to Curve\'s 3Pool (USDC/USDT/DAI) and earn trading fees plus CRV rewards.',
    tvl: 8900000,
    apr: 11.67,
    riskScore: 4,
    underlyingProtocols: ['Curve', 'Convex'],
    requiresPremium: false,
    tags: ['LP', 'Stable', 'DeFi'],
    performanceHistory: [
      { date: '2024-01', value: 9.8 },
      { date: '2024-02', value: 10.5 },
      { date: '2024-03', value: 12.1 },
      { date: '2024-04', value: 11.3 },
      { date: '2024-05', value: 11.9 },
      { date: '2024-06', value: 11.67 },
    ],
    riskDetails: {
      smartContract: 4,
      liquidation: 2,
      impermanentLoss: 5,
      protocol: 4
    }
  },
  {
    strategyId: 'yearn-dai-vault',
    name: 'Yearn DAI Vault',
    description: 'Automated yield farming strategy managed by Yearn Finance. Deploys DAI across multiple protocols for optimized returns.',
    tvl: 3200000,
    apr: 9.84,
    riskScore: 5,
    underlyingProtocols: ['Yearn', 'Multiple'],
    requiresPremium: true,
    requiredTier: 'optimizer',
    tags: ['Automated', 'Multi-Protocol'],
    performanceHistory: [
      { date: '2024-01', value: 8.5 },
      { date: '2024-02', value: 9.2 },
      { date: '2024-03', value: 10.1 },
      { date: '2024-04', value: 9.6 },
      { date: '2024-05', value: 10.3 },
      { date: '2024-06', value: 9.84 },
    ],
    riskDetails: {
      smartContract: 6,
      liquidation: 3,
      impermanentLoss: 4,
      protocol: 5
    }
  },
  {
    strategyId: 'uni-v3-eth-usdc',
    name: 'Uniswap V3 ETH/USDC',
    description: 'Concentrated liquidity provision on Uniswap V3 ETH/USDC pair with active range management.',
    tvl: 7800000,
    apr: 18.92,
    riskScore: 8,
    underlyingProtocols: ['Uniswap V3'],
    requiresPremium: true,
    requiredTier: 'optimizer',
    tags: ['LP', 'Active', 'High Yield'],
    performanceHistory: [
      { date: '2024-01', value: 15.2 },
      { date: '2024-02', value: 17.8 },
      { date: '2024-03', value: 19.5 },
      { date: '2024-04', value: 16.8 },
      { date: '2024-05', value: 20.1 },
      { date: '2024-06', value: 18.92 },
    ],
    riskDetails: {
      smartContract: 4,
      liquidation: 6,
      impermanentLoss: 9,
      protocol: 3
    }
  },
  {
    strategyId: 'balancer-stable',
    name: 'Balancer Stable Pool',
    description: 'Earn fees and BAL rewards by providing liquidity to Balancer\'s stable asset pools.',
    tvl: 4500000,
    apr: 7.23,
    riskScore: 3,
    underlyingProtocols: ['Balancer'],
    requiresPremium: false,
    tags: ['Stable', 'BAL Rewards'],
    performanceHistory: [
      { date: '2024-01', value: 6.8 },
      { date: '2024-02', value: 7.1 },
      { date: '2024-03', value: 7.5 },
      { date: '2024-04', value: 7.0 },
      { date: '2024-05', value: 7.4 },
      { date: '2024-06', value: 7.23 },
    ],
    riskDetails: {
      smartContract: 3,
      liquidation: 2,
      impermanentLoss: 3,
      protocol: 3
    }
  }
];