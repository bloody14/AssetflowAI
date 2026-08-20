import React from 'react';

interface LoadingStateProps {
  variant?: 'table' | 'cards' | 'detail' | 'inline';
}

export const LoadingState: React.FC<LoadingStateProps> = ({ variant = 'inline' }) => {
  const shimmerClass = 'bg-[#E0DDD6] animate-pulse rounded';

  if (variant === 'table') {
    return (
      <div className="w-full bg-[#FAF9F6] border border-[#E0DDD6] rounded p-4 flex flex-col gap-4">
        <div className={`h-6 w-full ${shimmerClass} bg-[#F3F1EC]`} />
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex gap-4">
            <div className={`h-4 w-1/4 ${shimmerClass}`} />
            <div className={`h-4 w-1/4 ${shimmerClass}`} />
            <div className={`h-4 w-1/4 ${shimmerClass}`} />
            <div className={`h-4 w-1/4 ${shimmerClass}`} />
          </div>
        ))}
      </div>
    );
  }

  if (variant === 'cards') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="bg-[#FAF9F6] border border-[#E0DDD6] rounded p-5">
            <div className={`h-5 w-1/2 mb-4 ${shimmerClass}`} />
            <div className={`h-4 w-full mb-2 ${shimmerClass}`} />
            <div className={`h-4 w-3/4 ${shimmerClass}`} />
          </div>
        ))}
      </div>
    );
  }

  if (variant === 'detail') {
    return (
      <div className="bg-[#FAF9F6] p-6 rounded border border-[#E0DDD6]">
        <div className={`h-8 w-1/3 mb-6 ${shimmerClass}`} />
        <div className="grid grid-cols-2 gap-x-8 gap-y-4">
          {[...Array(6)].map((_, i) => (
            <div key={i}>
              <div className={`h-3 w-1/4 mb-1.5 ${shimmerClass}`} />
              <div className={`h-5 w-3/4 ${shimmerClass}`} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return <div className={`h-4 w-full max-w-xs ${shimmerClass}`} />;
};
