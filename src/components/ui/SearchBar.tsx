import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  placeholder = 'Search...',
  className = ''
}) => {
  const [localVal, setLocalVal] = useState(value);

  useEffect(() => {
    setLocalVal(value);
  }, [value]);

  useEffect(() => {
    const handler = setTimeout(() => {
      onChange(localVal);
    }, 300);
    return () => clearTimeout(handler);
  }, [localVal, onChange]);

  return (
    <div className={`relative flex items-center ${className} w-full`}>
      <Search size={16} className="absolute left-3 text-soft-sage pointer-events-none" />
      <input
        type="text"
        value={localVal}
        onChange={(e) => setLocalVal(e.target.value)}
        className="w-full bg-white border border-soft-sage pl-10 pr-4 py-2 text-[13px] font-mono text-deep-ink focus:outline-none focus:border-asset-teal focus:ring-1 focus:ring-asset-teal placeholder-soft-sage transition-all"
        placeholder={placeholder}
      />
    </div>
  );
};

