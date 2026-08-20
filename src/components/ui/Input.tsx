import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, className = '', id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="w-full flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-[#181A1C]">
            {label}
          </label>
        )}
        <input
          id={inputId}
          ref={ref}
          className={`w-full bg-[#FAF9F6] border rounded px-3 py-2 text-[#181A1C] text-sm focus:outline-none focus:border-[#315C7D] transition-colors ${
            error ? 'border-[#B94A48] focus:border-[#B94A48]' : 'border-[#D8D5CE]'
          } disabled:bg-[#F3F1EC] disabled:text-[#92969C] disabled:cursor-not-allowed ${className}`}
          {...props}
        />
        {(error || helperText) && (
          <span className={`text-xs ${error ? 'text-[#B94A48]' : 'text-[#666A70]'}`}>
            {error || helperText}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
