import React, { useState } from 'react';
import { useAccount } from 'wagmi';
import { useSubscription } from '../contexts/SubscriptionContext';
import { Loader2, ArrowRight, Lock } from 'lucide-react';

const DeployButton = ({ strategy, variant = 'primary', className = '' }) => {
  const { isConnected } = useAccount();
  const { subscriptionTier, hasAccess } = useSubscription();
  const [isDeploying, setIsDeploying] = useState(false);
  const [amount, setAmount] = useState('');
  const [selectedToken, setSelectedToken] = useState('USDC');

  const tokens = ['USDC', 'DAI', 'USDT', 'ETH'];

  const handleDeploy = async () => {
    if (!hasAccess(strategy)) return;
    
    setIsDeploying(true);
    try {
      // Simulate deployment
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert(`Successfully deployed ${amount} ${selectedToken} to ${strategy.name}!`);
    } catch (error) {
      console.error('Deployment failed:', error);
    } finally {
      setIsDeploying(false);
    }
  };

  const getVariantClasses = () => {
    const base = 'w-full font-medium rounded-lg transition-all duration-200 flex items-center justify-center space-x-2';
    
    switch (variant) {
      case 'secondary':
        return `${base} px-4 py-2 bg-muted-dark/20 text-muted-dark border border-muted-dark hover:bg-muted-dark/30`;
      case 'disabled':
        return `${base} px-6 py-3 bg-gray-600 text-gray-400 cursor-not-allowed`;
      default:
        return `${base} px-6 py-3 bg-primary text-white hover:bg-primary-dark shadow-card`;
    }
  };

  if (!isConnected) {
    return (
      <div className={`${getVariantClasses()} ${className}`}>
        <Lock className="w-5 h-5" />
        <span>Connect Wallet</span>
      </div>
    );
  }

  if (!hasAccess(strategy)) {
    return (
      <div className="space-y-4">
        <div className="bg-yellow-500/20 border border-yellow-500/30 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Lock className="w-4 h-4 text-yellow-500" />
            <span className="text-sm font-medium text-yellow-500">Premium Strategy</span>
          </div>
          <p className="text-sm text-yellow-600">
            Upgrade to {strategy.requiredTier || 'Optimizer'} to access this strategy
          </p>
        </div>
        <button className={`${getVariantClasses()} opacity-50 cursor-not-allowed`} disabled>
          <Lock className="w-5 h-5" />
          <span>Upgrade Required</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-white mb-2">
          Amount to Deploy
        </label>
        <div className="flex space-x-2">
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="flex-1 px-3 py-2 bg-bg-dark border border-muted-dark rounded-lg text-white placeholder-muted-dark focus:border-primary focus:outline-none"
          />
          <select
            value={selectedToken}
            onChange={(e) => setSelectedToken(e.target.value)}
            className="px-3 py-2 bg-bg-dark border border-muted-dark rounded-lg text-white focus:border-primary focus:outline-none"
          >
            {tokens.map((token) => (
              <option key={token} value={token}>
                {token}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        onClick={handleDeploy}
        disabled={isDeploying || !amount || parseFloat(amount) <= 0}
        className={`${getVariantClasses()} ${className} ${
          (!amount || parseFloat(amount) <= 0) ? 'opacity-50 cursor-not-allowed' : ''
        }`}
      >
        {isDeploying ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Deploying...</span>
          </>
        ) : (
          <>
            <span>Deploy Capital</span>
            <ArrowRight className="w-5 h-5" />
          </>
        )}
      </button>

      {amount && parseFloat(amount) > 0 && (
        <div className="text-xs text-muted-dark space-y-1">
          <div className="flex justify-between">
            <span>Expected APR:</span>
            <span className="text-accent">{strategy.apr.toFixed(2)}%</span>
          </div>
          <div className="flex justify-between">
            <span>Est. Monthly Yield:</span>
            <span className="text-white">
              ${((parseFloat(amount) * strategy.apr) / 100 / 12).toFixed(2)} {selectedToken}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeployButton;