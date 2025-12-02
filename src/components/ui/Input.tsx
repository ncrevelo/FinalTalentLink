import React from 'react';
import { useUniqueId } from '../../shared/hooks';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  className = '',
  id,
  ...props
}) => {
  const generatedId = useUniqueId('input');
  const inputId = id || generatedId;
  
  const inputClasses = `
    block w-full px-4 py-2.5 border rounded-xl shadow-sm bg-white/90
    focus:outline-none focus:ring-2 focus:ring-offset-2
    ${error 
      ? 'border-red-300 text-red-900 placeholder-red-300 focus:ring-red-500 focus:border-red-500' 
      : 'border-purple-200 text-gray-900 placeholder-gray-500 focus:ring-purple-500 focus:border-purple-500'
    }
    disabled:bg-gray-100 disabled:text-gray-500
    ${className}
  `.replace(/\s+/g, ' ').trim();

  return (
    <div className="space-y-1">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-semibold text-purple-900">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={inputClasses}
        {...props}
      />
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
      {helperText && !error && (
        <p className="text-sm text-gray-500">{helperText}</p>
      )}
    </div>
  );
};
