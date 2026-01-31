import React from 'react';

const Card = ({ children, className = '', shadow = 'md', rounded = 'lg', border = true, ...props }) => {
  const shadowClasses = {
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg',
    xl: 'shadow-xl',
    '2xl': 'shadow-2xl',
    none: ''
  };

  const roundedClasses = {
    none: 'rounded-none',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-xl',
    '2xl': 'rounded-2xl',
    full: 'rounded-full'
  };

  const baseClasses = `glass-dark backdrop-blur-xl ${shadowClasses[shadow]} ${roundedClasses[rounded]} border border-white/10 transition-all duration-300 hover:shadow-xl hover:border-white/20 transform hover:scale-105`;

  return (
    <div
      className={`${baseClasses} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

const CardHeader = ({ children, className = '', borderBottom = true }) => {
  const borderClass = borderBottom ? 'border-b border-white/10' : '';
  return (
    <div className={`p-6 ${borderClass} ${className}`}>
      {children}
    </div>
  );
};

const CardTitle = ({ children, className = '' }) => {
  return (
    <h3 className={`text-xl font-semibold text-gray-200 leading-tight ${className}`}>
      {children}
    </h3>
  );
};

const CardDescription = ({ children, className = '' }) => {
  return (
    <p className={`text-sm text-gray-400 mt-2 ${className}`}>
      {children}
    </p>
  );
};

const CardContent = ({ children, className = '' }) => {
  return (
    <div className={`p-6 pt-0 space-y-4 ${className}`}>
      {children}
    </div>
  );
};

const CardFooter = ({ children, className = '', borderTop = true }) => {
  const borderClass = borderTop ? 'border-t border-white/10' : '';
  return (
    <div className={`p-6 pt-0 ${borderClass} ${className}`}>
      {children}
    </div>
  );
};

Card.Header = CardHeader;
Card.Title = CardTitle;
Card.Description = CardDescription;
Card.Content = CardContent;
Card.Footer = CardFooter;

export default Card;