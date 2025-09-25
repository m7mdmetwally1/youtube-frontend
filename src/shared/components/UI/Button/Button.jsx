import React from 'react';

const Button = ({ 
  children,
  type = 'button',
  disabled = false,
  onClick,
  variant = 'primary',
  ...props
}) => {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`btn btn-${variant}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
