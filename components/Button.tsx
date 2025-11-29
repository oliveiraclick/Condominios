import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost' | 'social';
  icon?: React.ReactNode;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  icon,
  fullWidth = false,
  ...props 
}) => {
  const baseStyles = "h-12 px-6 rounded-2xl font-bold transition-all duration-200 flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-lime-400 text-gray-900 hover:bg-lime-500 shadow-lg shadow-lime-400/20",
    outline: "border-2 border-gray-200 bg-white text-gray-700 hover:border-lime-400 hover:text-lime-600",
    ghost: "bg-transparent text-lime-600 hover:bg-lime-50",
    social: "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {icon && <span className="text-xl">{icon}</span>}
      {children}
    </button>
  );
};
