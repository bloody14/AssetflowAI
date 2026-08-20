import React from 'react';
import { LucideIcon } from 'lucide-react';

export interface TimelineItem {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  timestamp: string;
  statusColor?: string;
}

interface TimelineProps {
  items: TimelineItem[];
  variant?: 'default' | 'engineering';
}

export const Timeline: React.FC<TimelineProps> = ({ items, variant = 'default' }) => {
  return (
    <div className="relative border-l-2 border-[#E0DDD6] ml-4 py-2">
      {items.map((item, index) => {
        const Icon = item.icon;
        return (
          <div key={item.id} className={`mb-8 ml-6 relative ${index === items.length - 1 ? 'mb-0' : ''}`}>
            <span className="absolute -left-[35px] flex items-center justify-center w-8 h-8 bg-[#FAF9F6] border border-[#E0DDD6] rounded-full text-[#666A70]">
              <Icon className="w-4 h-4" />
            </span>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-medium text-[#181A1C]">{item.title}</h4>
                {item.statusColor && (
                  <span className={`w-2 h-2 rounded-full ${item.statusColor}`} />
                )}
              </div>
              <p className="text-sm text-[#666A70]">{item.description}</p>
              <time className={`text-xs ${variant === 'engineering' ? 'font-mono text-[#315C7D]' : 'text-[#92969C]'}`}>
                {item.timestamp}
              </time>
            </div>
          </div>
        );
      })}
    </div>
  );
};
