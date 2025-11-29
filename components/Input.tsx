import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: React.ReactNode;
  isPassword?: boolean;
  error?: string;
}

export const Input: React.FC<InputProps> = ({ 
  label, 
  icon, 
  isPassword = false, 
  className = '', 
  error,
  ...props 
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : props.type || 'text';

  return (
    <div className="w-full mb-4">
      {label && <label className="block text-sm font-semibold text-gray-600 mb-1 ml-1">{label}</label>}
      <div className="relative">
        <input
          type={inputType}
          className={`w-full h-12 px-4 rounded-2xl bg-white border-2 border-gray-100 focus:border-lime-400 focus:ring-0 focus:outline-none transition-colors text-gray-800 placeholder-gray-400 ${error ? 'border-red-400' : ''} ${className}`}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
          >
            {showPassword ? <EyeOff size={20} strokeWidth={1.5} /> : <Eye size={20} strokeWidth={1.5} />}
          </button>
        )}
        {!isPassword && icon && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
            {icon}
          </div>
        )}
      </div>
      {error && <p className="text-xs text-red-500 mt-1 ml-1">{error}</p>}
    </div>
  );
};
