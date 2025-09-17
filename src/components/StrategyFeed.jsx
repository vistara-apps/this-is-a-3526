import React from 'react';
import StrategyCard from './StrategyCard';
import { mockStrategies } from '../data/mockData';
import { TrendingUp, Shield, Zap } from 'lucide-react';

const StrategyFeed = ({ onStrategySelect }) => {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-semibold text-white mb-4">
          Curated DeFi Strategies
        </h2>
        <p className="text-muted-dark max-w-2xl mx-auto">
          Discover vetted yield farming strategies with transparent risk assessments and one-click deployment
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-surface-dark p-6 rounded-lg border border-muted-dark">
          <div className="flex items-center space-x-3 mb-2">
            <TrendingUp className="w-5 h-5 text-accent" />
            <span className="text-sm font-medium text-muted-dark">Total Strategies</span>
          </div>
          <div className="text-2xl font-bold text-white">{mockStrategies.length}</div>
        </div>
        
        <div className="bg-surface-dark p-6 rounded-lg border border-muted-dark">
          <div className="flex items-center space-x-3 mb-2">
            <Shield className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium text-muted-dark">Avg Risk Score</span>
          </div>
          <div className="text-2xl font-bold text-white">7.2</div>
        </div>
        
        <div className="bg-surface-dark p-6 rounded-lg border border-muted-dark">
          <div className="flex items-center space-x-3 mb-2">
            <Zap className="w-5 h-5 text-yellow-500" />
            <span className="text-sm font-medium text-muted-dark">Avg APR</span>
          </div>
          <div className="text-2xl font-bold text-white">12.4%</div>
        </div>
      </div>

      {/* Strategy Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockStrategies.map((strategy) => (
          <StrategyCard
            key={strategy.strategyId}
            strategy={strategy}
            onClick={() => onStrategySelect(strategy)}
            variant="default"
          />
        ))}
      </div>
    </div>
  );
};

export default StrategyFeed;