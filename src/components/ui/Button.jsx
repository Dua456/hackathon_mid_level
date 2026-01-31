import React from 'react';

const Button = ({ children, variant = 'primary', size = 'md', onClick, disabled, className = '', ...props }) => {
  const variants = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    outline: 'btn-outline',
    ghost: 'btn-ghost',
    danger: 'btn-danger'
  };

  const sizes = {
    sm: 'sm',
    md: 'md',
    lg: 'lg'
  };

  const disabledClass = disabled ? 'opacity-50 cursor-not-allowed' : '';

  const combinedClass = `${variants[variant]} ${sizes[size]} ${disabledClass} ${className}`;

  return (
    <button
      className={combinedClass}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;