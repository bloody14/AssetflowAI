import React from 'react';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { label: string; value: string | number }[];
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, options, className = '', id, ...props }, ref) => {
    const selectId = id || label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="w-full flex flex-col gap-1.5">
        {label && (
          <label htmlFor={selectId} className="text-sm font-medium text-[#181A1C]">
            {label}
          </label>
        )}
        <select
          id={selectId}
          ref={ref}
          className={`w-full bg-[#FAF9F6] border rounded px-3 py-2 text-[#181A1C] text-sm focus:outline-none focus:border-[#315C7D] transition-colors appearance-none ${
            error ? 'border-[#B94A48] focus:border-[#B94A48]' : 'border-[#D8D5CE]'
          } disabled:bg-[#F3F1EC] disabled:text-[#92969C] disabled:cursor-not-allowed ${className}`}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {error && <span className="text-xs text-[#B94A48]">{error}</span>}
      </div>
    );
  }
);

Select.displayName = 'Select';
