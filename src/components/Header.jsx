import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import { useSubscription } from '../contexts/SubscriptionContext';
import { Crown, Settings } from 'lucide-react';

const Header = ({ onShowSubscription }) => {
  const { isConnected } = useAccount();
  const { subscriptionTier } = useSubscription();

  return (
    <header className="bg-surface-dark border-b border-muted-dark">
      <div className="container mx-auto px-4 py-4 max-w-6xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-white">YieldSculpt</h1>
            {isConnected && subscriptionTier && (
              <div className="flex items-center space-x-2 bg-accent/20 px-3 py-1 rounded-full">
                <Crown className="w-4 h-4 text-accent" />
                <span className="text-sm font-medium text-accent capitalize">
                  {subscriptionTier}
                </span>
              </div>
            )}
          </div>
          
          <div className="flex items-center space-x-4">
            {isConnected && (
              <button
                onClick={onShowSubscription}
                className="flex items-center space-x-2 px-4 py-2 bg-primary/20 text-primary rounded-lg hover:bg-primary/30 transition-colors"
              >
                <Settings className="w-4 h-4" />
                <span className="hidden sm:inline">Subscription</span>
              </button>
            )}
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;