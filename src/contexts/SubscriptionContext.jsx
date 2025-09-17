import React, { createContext, useContext, useState } from 'react';

const SubscriptionContext = createContext();

export const useSubscription = () => {
  const context = useContext(SubscriptionContext);
  if (!context) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  return context;
};

export const SubscriptionProvider = ({ children }) => {
  const [subscriptionTier, setSubscriptionTier] = useState(null);

  const hasAccess = (strategy) => {
    if (!subscriptionTier) return false;
    
    // Explorer tier has limited access
    if (subscriptionTier === 'explorer') {
      return !strategy.requiresPremium;
    }
    
    // Optimizer tier has full access
    if (subscriptionTier === 'optimizer') {
      return true;
    }
    
    return false;
  };

  const value = {
    subscriptionTier,
    setSubscriptionTier,
    hasAccess,
  };

  return (
    <SubscriptionContext.Provider value={value}>
      {children}
    </SubscriptionContext.Provider>
  );
};