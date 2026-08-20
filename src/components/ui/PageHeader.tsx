import React from 'react';

interface PageHeaderProps {
  eyebrow: string;
  heading: string;
  subheading: string;
  actions?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ eyebrow, heading, subheading, actions }) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-soft-sage pb-4 mb-6 gap-4">
      <div className="flex flex-col">
        <span className="text-[10px] font-mono tracking-widest text-deep-teal uppercase mb-1">
          {eyebrow}
        </span>
        <h1 className="text-2xl font-bold text-deep-ink tracking-tight">
          {heading}
        </h1>
        <p className="text-[13px] text-deep-teal mt-1 max-w-2xl">
          {subheading}
        </p>
      </div>
      {actions && (
        <div className="flex flex-wrap gap-2 w-full sm:w-auto mt-4 sm:mt-0">
          {actions}
        </div>
      )}
    </div>
  );
};
