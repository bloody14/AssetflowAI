import React from 'react';
import { ChartDataPoint } from '../../types';

interface AssetLandscapeProps {
  data: ChartDataPoint[];
}

export const AssetLandscape: React.FC<AssetLandscapeProps> = ({ data }) => {
  // Sort data by value descending to show largest groups first
  const sortedData = [...data].sort((a, b) => b.value - a.value);
  const total = sortedData.reduce((sum, item) => sum + item.value, 0);

  // Use a constrained palette based on the approved industrial design
  const colors = [
    '#315C7D', // Asset Blue
    '#2E7770', // Signal Teal
    '#5E668F', // AI Accent
    '#4A4D52', // Darker gray
    '#92969C', // Mid gray
    '#D8D5CE', // Stone
    '#E0DDD6', // Light gray
  ];

  return (
    <div className="w-full flex flex-col h-full justify-center">
      <div className="mb-6">
        <div className="flex justify-between items-baseline mb-2">
          <span className="text-sm font-semibold text-text-primary">Total Fleet</span>
          <span className="text-xl font-bold text-text-primary">{total.toLocaleString()}</span>
        </div>
        
        {/* The continuous horizontal distribution bar */}
        <div className="h-4 w-full bg-stone-light rounded-sm flex overflow-hidden shadow-inner">
          {sortedData.map((item, index) => (
            <div
              key={item.name}
              style={{
                width: `${(item.value / total) * 100}%`,
                backgroundColor: colors[index % colors.length]
              }}
              className="h-full border-r border-white/20 last:border-r-0 hover:opacity-90 transition-opacity cursor-pointer"
              title={`${item.name}: ${item.value} (${((item.value / total) * 100).toFixed(1)}%)`}
            />
          ))}
        </div>
      </div>

      {/* Legend Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-2 mt-4">
        {sortedData.map((item, index) => (
          <div key={item.name} className="flex items-center gap-2">
            <div 
              className="w-2.5 h-2.5 rounded-sm flex-shrink-0" 
              style={{ backgroundColor: colors[index % colors.length] }} 
            />
            <div className="flex flex-col">
              <span className="text-[11px] font-semibold text-text-primary uppercase tracking-wider leading-none">
                {item.name}
              </span>
              <span className="text-[10px] text-text-muted mt-1 leading-none">
                {item.value.toLocaleString()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
