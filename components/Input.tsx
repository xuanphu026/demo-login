
import React, { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: React.ReactNode;
  error?: string;
}

export const Input: React.FC<InputProps> = ({ label, icon, error, className = '', ...props }) => {
  return (
    <div className="w-full space-y-2 group">
      <label className="block text-sm font-bold text-gray-700 group-focus-within:text-indigo-600 transition-colors">
        {label}
      </label>
      <div className="relative">
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-indigo-500 transition-colors">
            {icon}
          </div>
        )}
        <input
          className={`
            w-full px-4 py-3.5 rounded-xl border-2 bg-white
            transition-all duration-200 ease-in-out
            focus:outline-none focus:ring-0 focus:border-indigo-500
            disabled:opacity-50 disabled:cursor-not-allowed
            placeholder:text-gray-300 font-medium
            ${icon ? 'pl-12' : ''}
            ${error ? 'border-red-500 focus:border-red-500' : 'border-gray-100'}
            ${className}
          `}
          {...props}
        />
      </div>
      {error && (
        <p className="text-sm text-red-500 animate-pulse font-medium">
          {error}
        </p>
      )}
    </div>
  );
};
