import React, { useState } from 'react';
import { ArrowLeft, ExternalLink, TrendingUp, DollarSign, Shield, Users } from 'lucide-react';
import RiskIndicator from './RiskIndicator';
import AnalyticsChart from './AnalyticsChart';
import DeployButton from './DeployButton';

const StrategyDetails = ({ strategy, onBack }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const formatTVL = (tvl) => {
    if (tvl >= 1000000) {
      return `$${(tvl / 1000000).toFixed(2)}M`;
    }
    return `$${(tvl / 1000).toFixed(0)}K`;
  };

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'analytics', label: 'Analytics' },
    { id: 'risks', label: 'Risk Assessment' }
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-6">
        <button
          onClick={onBack}
          className="p-2 bg-surface-dark border border-muted-dark rounded-lg hover:border-primary/50 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <div>
          <h1 className="text-3xl font-semibold text-white">{strategy.name}</h1>
          <p className="text-muted-dark">{strategy.underlyingProtocols.join(' + ')}</p>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-surface-dark p-6 rounded-lg border border-muted-dark">
          <div className="flex items-center space-x-3 mb-2">
            <TrendingUp className="w-5 h-5 text-accent" />
            <span className="text-sm font-medium text-muted-dark">Current APR</span>
          </div>
          <div className="text-2xl font-bold text-accent">{strategy.apr.toFixed(2)}%</div>
        </div>
        
        <div className="bg-surface-dark p-6 rounded-lg border border-muted-dark">
          <div className="flex items-center space-x-3 mb-2">
            <DollarSign className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium text-muted-dark">Total TVL</span>
          </div>
          <div className="text-2xl font-bold text-white">{formatTVL(strategy.tvl)}</div>
        </div>
        
        <div className="bg-surface-dark p-6 rounded-lg border border-muted-dark">
          <div className="flex items-center space-x-3 mb-2">
            <Shield className="w-5 h-5 text-yellow-500" />
            <span className="text-sm font-medium text-muted-dark">Risk Score</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-white">{strategy.riskScore}/10</div>
            <RiskIndicator score={strategy.riskScore} size="sm" showLabel={false} />
          </div>
        </div>
        
        <div className="bg-surface-dark p-6 rounded-lg border border-muted-dark">
          <div className="flex items-center space-x-3 mb-2">
            <Users className="w-5 h-5 text-green-500" />
            <span className="text-sm font-medium text-muted-dark">Depositors</span>
          </div>
          <div className="text-2xl font-bold text-white">1,247</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-muted-dark">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-dark hover:text-white hover:border-muted-dark'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="bg-surface-dark p-6 rounded-lg border border-muted-dark">
                <h3 className="text-lg font-semibold text-white mb-4">Strategy Description</h3>
                <p className="text-muted-dark leading-relaxed mb-4">
                  {strategy.description}
                </p>
                <div className="space-y-3">
                  <div>
                    <span className="text-sm font-medium text-white">Protocols: </span>
                    <span className="text-muted-dark">{strategy.underlyingProtocols.join(', ')}</span>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-white">Strategy Type: </span>
                    <span className="text-muted-dark">Lending & Yield Farming</span>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-white">Minimum Deposit: </span>
                    <span className="text-muted-dark">$100 USDC</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div className="bg-surface-dark p-6 rounded-lg border border-muted-dark">
                <h3 className="text-lg font-semibold text-white mb-4">Performance History</h3>
                <AnalyticsChart data={strategy.performanceHistory} type="line" />
              </div>
              
              <div className="bg-surface-dark p-6 rounded-lg border border-muted-dark">
                <h3 className="text-lg font-semibold text-white mb-4">TVL History</h3>
                <AnalyticsChart data={strategy.tvlHistory} type="bar" />
              </div>
            </div>
          )}

          {activeTab === 'risks' && (
            <div className="space-y-6">
              <div className="bg-surface-dark p-6 rounded-lg border border-muted-dark">
                <h3 className="text-lg font-semibold text-white mb-4">Risk Breakdown</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-bg-dark rounded-lg">
                    <span className="text-white">Smart Contract Risk</span>
                    <RiskIndicator score={strategy.riskDetails?.smartContract || 3} size="sm" />
                  </div>
                  <div className="flex justify-between items-center p-3 bg-bg-dark rounded-lg">
                    <span className="text-white">Liquidation Risk</span>
                    <RiskIndicator score={strategy.riskDetails?.liquidation || 5} size="sm" />
                  </div>
                  <div className="flex justify-between items-center p-3 bg-bg-dark rounded-lg">
                    <span className="text-white">Impermanent Loss</span>
                    <RiskIndicator score={strategy.riskDetails?.impermanentLoss || 7} size="sm" />
                  </div>
                  <div className="flex justify-between items-center p-3 bg-bg-dark rounded-lg">
                    <span className="text-white">Protocol Risk</span>
                    <RiskIndicator score={strategy.riskDetails?.protocol || 4} size="sm" />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-surface-dark p-6 rounded-lg border border-muted-dark">
            <h3 className="text-lg font-semibold text-white mb-4">Deploy Capital</h3>
            <DeployButton strategy={strategy} variant="primary" />
          </div>

          <div className="bg-surface-dark p-6 rounded-lg border border-muted-dark">
            <h3 className="text-lg font-semibold text-white mb-4">Quick Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-dark">7-day APR</span>
                <span className="text-white font-medium">12.4%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-dark">30-day APR</span>
                <span className="text-white font-medium">11.8%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-dark">Max Drawdown</span>
                <span className="text-white font-medium">-2.1%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-dark">Sharpe Ratio</span>
                <span className="text-white font-medium">2.34</span>
              </div>
            </div>
          </div>

          <div className="bg-surface-dark p-6 rounded-lg border border-muted-dark">
            <h3 className="text-lg font-semibold text-white mb-4">External Links</h3>
            <div className="space-y-2">
              <a
                href="#"
                className="flex items-center space-x-2 text-primary hover:text-primary-dark transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>View on Aave</span>
              </a>
              <a
                href="#"
                className="flex items-center space-x-2 text-primary hover:text-primary-dark transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Strategy Contract</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StrategyDetails;