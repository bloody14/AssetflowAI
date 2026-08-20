import React from 'react';

export type AssetStatus = 'active' | 'available' | 'allocated' | 'maintenance' | 'retired' | 'disposed';

interface StatusIndicatorProps {
  status: AssetStatus;
  size?: 'sm' | 'md';
}

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({ status, size = 'md' }) => {
  const statusColors: Record<AssetStatus, string> = {
    active: 'text-green border-green',
    available: 'text-blue border-blue',
    allocated: 'text-amber border-amber',
    maintenance: 'text-rust border-rust',
    retired: 'text-text-muted border-border',
    disposed: 'text-text-secondary border-border-dark'
  };

  const bgColors: Record<AssetStatus, string> = {
    active: 'bg-green',
    available: 'bg-blue',
    allocated: 'bg-amber',
    maintenance: 'bg-rust',
    retired: 'bg-text-muted',
    disposed: 'bg-text-secondary'
  };

  const pad = size === 'sm' ? 'px-1.5 py-0.5' : 'px-2 py-1';
  const dotSize = size === 'sm' ? 'w-1 h-1' : 'w-1.5 h-1.5';
  const textSize = size === 'sm' ? 'text-[9px]' : 'text-[11px]';

  return (
    <div className={`inline-flex items-center gap-1.5 ${pad} border ${statusColors[status]} bg-white/50 backdrop-blur-sm shadow-sm rounded-sm`}>
      <span className={`${dotSize} rounded-full ${bgColors[status]} shadow-inner`} />
      <span className={`uppercase font-mono font-medium tracking-wider ${textSize}`}>
        {status}
      </span>
    </div>
  );
};
