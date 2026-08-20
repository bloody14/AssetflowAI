import React from 'react';
import { LucideIcon } from 'lucide-react';
import { Button } from './Button';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionText?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon: Icon,
  title,
  description,
  actionText,
  onAction
}) => {
  return (
    <div className="w-full flex flex-col items-center justify-center p-12 bg-[#FAF9F6] border border-dashed border-[#D8D5CE] rounded text-center">
      <div className="w-12 h-12 rounded-full bg-[#F3F1EC] flex items-center justify-center mb-4 text-[#666A70]">
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-lg font-medium text-[#181A1C] mb-2">{title}</h3>
      <p className="text-[#666A70] text-sm max-w-md mb-6">{description}</p>
      {actionText && onAction && (
        <Button variant="secondary" onClick={onAction}>
          {actionText}
        </Button>
      )}
    </div>
  );
};
