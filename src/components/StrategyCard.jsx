import React from 'react';
import RiskIndicator from './RiskIndicator';
import { TrendingUp, Lock, ExternalLink } from 'lucide-react';

const StrategyCard = ({ strategy, onClick, variant = 'default' }) => {
  const getVariantClasses = () => {
    switch (variant) {
      case 'compact':
        return 'p-4';
      case 'featured':
        return 'p-6 border-2 border-accent';
      default:
        return 'p-6';
    }
  };

  const formatTVL = (tvl) => {
    if (tvl >= 1000000) {
      return `$${(tvl / 1000000).toFixed(1)}M`;
    }
    return `$${(tvl / 1000).toFixed(0)}K`;
  };

  return (
    <div
      className={`bg-surface-dark border border-muted-dark rounded-lg cursor-pointer hover:border-primary/50 transition-all duration-200 hover:shadow-card animate-fade-in ${getVariantClasses()}`}
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-white mb-1">
            {strategy.name}
          </h3>
          <div className="flex items-center space-x-2 text-sm text-muted-dark">
            <span>{strategy.underlyingProtocols.join(', ')}</span>
            {strategy.isLocked && <Lock className="w-3 h-3" />}
          </div>
        </div>
        <RiskIndicator score={strategy.riskScore} size="sm" />
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-dark">APR</span>
          <div className="flex items-center space-x-1">
            <TrendingUp className="w-4 h-4 text-accent" />
            <span className="text-lg font-bold text-accent">
              {strategy.apr.toFixed(2)}%
            </span>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-dark">TVL</span>
          <span className="font-medium text-white">
            {formatTVL(strategy.tvl)}
          </span>
        </div>
      </div>

      <p className="text-sm text-muted-dark mb-4 line-clamp-2">
        {strategy.description}
      </p>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          {strategy.tags?.slice(0, 2).map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-primary/20 text-primary text-xs rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
        <ExternalLink className="w-4 h-4 text-muted-dark" />
      </div>
    </div>
  );
};

export default StrategyCard;