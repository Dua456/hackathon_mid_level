import React from 'react';

const Button = ({ children, variant = 'primary', size = 'md', onClick, disabled, className = '', isLoading = false, ...props }) => {
  const baseClasses = "inline-flex items-center justify-center font-medium rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary: "bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 focus:ring-indigo-500 shadow-xl hover:shadow-2xl transform hover:scale-105",
    secondary: "glass backdrop-blur-lg border border-white/20 text-gray-300 hover:bg-white/10 focus:ring-indigo-500",
    outline: "glass backdrop-blur-lg border-2 border-indigo-500 text-indigo-400 hover:bg-white/5 focus:ring-indigo-500",
    ghost: "glass backdrop-blur-lg bg-transparent text-gray-300 hover:bg-white/10 focus:ring-indigo-500",
    danger: "bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700 focus:ring-red-500 shadow-xl hover:shadow-2xl transform hover:scale-105",
    success: "bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700 focus:ring-green-500 shadow-xl hover:shadow-2xl transform hover:scale-105",
    gradient: "bg-gradient-to-r from-indigo-500 via-purple-600 to-cyan-500 text-white hover:opacity-90 focus:ring-indigo-500 shadow-xl hover:shadow-2xl transform hover:scale-105"
  };

  const sizes = {
    xs: "px-3 py-1.5 text-xs",
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-2.5 text-sm",
    lg: "px-8 py-3 text-base",
    xl: "px-10 py-4 text-lg"
  };

  const disabledClass = disabled || isLoading ? 'opacity-50 cursor-not-allowed' : '';
  const loadingClass = isLoading ? 'pointer-events-none' : '';

  const combinedClass = `${baseClasses} ${variants[variant]} ${sizes[size]} ${disabledClass} ${loadingClass} ${className} glass-hover`;

  return (
    <button
      className={combinedClass}
      onClick={onClick}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <div className="flex items-center">
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Loading...
        </div>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;