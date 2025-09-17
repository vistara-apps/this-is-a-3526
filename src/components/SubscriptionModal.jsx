import React, { useState } from 'react';
import { X, Crown, Zap, Check } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { useSubscription } from '../contexts/SubscriptionContext';

const SubscriptionModal = ({ onClose }) => {
  const [selectedTier, setSelectedTier] = useState('optimizer');
  const [isProcessing, setIsProcessing] = useState(false);
  const { createSession } = usePaymentContext();
  const { setSubscriptionTier } = useSubscription();

  const plans = {
    explorer: {
      name: 'Explorer',
      price: '$5',
      period: '/month',
      icon: Zap,
      features: [
        'Access to 3 curated strategies',
        'Basic analytics dashboard',
        'Risk assessment tools',
        'Community support'
      ],
      limitations: [
        'Limited to single strategy deployment',
        'Basic performance metrics only'
      ]
    },
    optimizer: {
      name: 'Optimizer',
      price: '$15',
      period: '/month',
      icon: Crown,
      features: [
        'Access to ALL strategies',
        'Advanced analytics & insights',
        'Real-time performance tracking',
        'Multi-strategy deployment',
        'Early access to new strategies',
        'Priority support',
        'Custom strategy requests'
      ],
      popular: true
    }
  };

  const handleSubscribe = async () => {
    setIsProcessing(true);
    try {
      await createSession();
      setSubscriptionTier(selectedTier);
      onClose();
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface-dark border border-muted-dark rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-scale-in">
        <div className="p-6 border-b border-muted-dark">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold text-white">Choose Your Plan</h2>
              <p className="text-muted-dark mt-1">Unlock the full potential of YieldSculpt</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-muted-dark/20 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-muted-dark" />
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(plans).map(([key, plan]) => {
              const Icon = plan.icon;
              const isSelected = selectedTier === key;
              
              return (
                <div
                  key={key}
                  className={`relative border rounded-lg p-6 cursor-pointer transition-all ${
                    isSelected
                      ? 'border-primary bg-primary/5'
                      : 'border-muted-dark hover:border-primary/50'
                  } ${plan.popular ? 'ring-2 ring-accent/50' : ''}`}
                  onClick={() => setSelectedTier(key)}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <div className="bg-accent text-white px-3 py-1 rounded-full text-sm font-medium">
                        Most Popular
                      </div>
                    </div>
                  )}

                  <div className="flex items-center space-x-3 mb-4">
                    <div className={`p-2 rounded-lg ${isSelected ? 'bg-primary/20' : 'bg-muted-dark/20'}`}>
                      <Icon className={`w-6 h-6 ${isSelected ? 'text-primary' : 'text-muted-dark'}`} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
                      <div className="flex items-baseline space-x-1">
                        <span className="text-2xl font-bold text-white">{plan.price}</span>
                        <span className="text-muted-dark">{plan.period}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {plan.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <Check className="w-4 h-4 text-accent flex-shrink-0" />
                        <span className="text-sm text-white">{feature}</span>
                      </div>
                    ))}
                    {plan.limitations?.map((limitation, index) => (
                      <div key={`limit-${index}`} className="flex items-center space-x-3">
                        <X className="w-4 h-4 text-red-500 flex-shrink-0" />
                        <span className="text-sm text-muted-dark">{limitation}</span>
                      </div>
                    ))}
                  </div>

                  {isSelected && (
                    <div className="absolute inset-0 border-2 border-primary rounded-lg pointer-events-none"></div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex justify-center">
            <button
              onClick={handleSubscribe}
              disabled={isProcessing}
              className="px-8 py-3 bg-primary text-white font-medium rounded-lg hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Processing...</span>
                </>
              ) : (
                <span>Subscribe to {plans[selectedTier].name}</span>
              )}
            </button>
          </div>

          <p className="text-center text-xs text-muted-dark mt-4">
            By subscribing, you agree to our Terms of Service and Privacy Policy.
            Cancel anytime.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionModal;