import React from 'react';
import { Shield, AlertTriangle, AlertCircle, XCircle } from 'lucide-react';

const RiskIndicator = ({ score, size = 'md', showLabel = true }) => {
  const getRiskLevel = (score) => {
    if (score <= 3) return 'low';
    if (score <= 6) return 'medium';
    if (score <= 8) return 'high';
    return 'critical';
  };

  const getRiskConfig = (level) => {
    const configs = {
      low: {
        color: 'text-green-500',
        bgColor: 'bg-green-500/20',
        borderColor: 'border-green-500/30',
        icon: Shield,
        label: 'Low Risk'
      },
      medium: {
        color: 'text-yellow-500',
        bgColor: 'bg-yellow-500/20',
        borderColor: 'border-yellow-500/30',
        icon: AlertTriangle,
        label: 'Medium Risk'
      },
      high: {
        color: 'text-orange-500',
        bgColor: 'bg-orange-500/20',
        borderColor: 'border-orange-500/30',
        icon: AlertCircle,
        label: 'High Risk'
      },
      critical: {
        color: 'text-red-500',
        bgColor: 'bg-red-500/20',
        borderColor: 'border-red-500/30',
        icon: XCircle,
        label: 'Critical Risk'
      }
    };
    return configs[level];
  };

  const riskLevel = getRiskLevel(score);
  const config = getRiskConfig(riskLevel);
  const Icon = config.icon;

  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  };

  const containerSizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-2 text-sm',
    lg: 'px-4 py-3 text-base'
  };

  return (
    <div className={`flex items-center space-x-2 rounded-full border ${config.bgColor} ${config.borderColor} ${containerSizeClasses[size]}`}>
      <Icon className={`${sizeClasses[size]} ${config.color}`} />
      {showLabel && (
        <span className={`font-medium ${config.color}`}>
          {score}/10
        </span>
      )}
    </div>
  );
};

export default RiskIndicator;