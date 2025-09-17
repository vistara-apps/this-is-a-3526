import React, { useState } from 'react';
import { useAccount } from 'wagmi';
import Header from './components/Header';
import StrategyFeed from './components/StrategyFeed';
import StrategyDetails from './components/StrategyDetails';
import SubscriptionModal from './components/SubscriptionModal';
import { SubscriptionProvider } from './contexts/SubscriptionContext';

function App() {
  const { isConnected } = useAccount();
  const [selectedStrategy, setSelectedStrategy] = useState(null);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);

  return (
    <SubscriptionProvider>
      <div className="min-h-screen bg-bg-dark">
        <Header onShowSubscription={() => setShowSubscriptionModal(true)} />
        
        <main className="container mx-auto px-4 py-6 max-w-6xl">
          {!isConnected ? (
            <div className="text-center py-20">
              <h1 className="text-5xl font-bold text-white mb-6">
                YieldSculpt
              </h1>
              <p className="text-xl text-muted-dark mb-8 max-w-2xl mx-auto">
                Discover and deploy curated DeFi yield strategies with confidence
              </p>
              <p className="text-muted-dark">
                Connect your wallet to get started
              </p>
            </div>
          ) : selectedStrategy ? (
            <StrategyDetails 
              strategy={selectedStrategy} 
              onBack={() => setSelectedStrategy(null)}
            />
          ) : (
            <StrategyFeed onStrategySelect={setSelectedStrategy} />
          )}
        </main>

        {showSubscriptionModal && (
          <SubscriptionModal onClose={() => setShowSubscriptionModal(false)} />
        )}
      </div>
    </SubscriptionProvider>
  );
}

export default App;