import React, { useState } from 'react';
import './Input.css';

const Input = ({ 
  label,
  type = 'text',
  placeholder = '',
  error = '',
  required = false,
  disabled = false,
  value = '',
  onChange,
  name,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);
  
  const inputType = type === 'password' && showPassword ? 'text' : type;

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="input-field">
      {label && (
        <label>
          {label}
          {required && <span>*</span>}
        </label>
      )}      
      <div className="input-wrapper">
        <input
          type={inputType}
          placeholder={placeholder}
          className={error ? 'error' : ''}
          disabled={disabled}
          value={value}
          onChange={onChange}
          name={name}
          {...props}
        />
        
        {type === 'password' && (
          <button
            type="button"
            className="password-toggle"
            onClick={togglePasswordVisibility}
            tabIndex={-1}
          >
            {showPassword ? '🙈' : '👁️'}
          </button>
        )}
      </div>
      
      {error && (
        <span className="error-message">
          {error}
        </span>
      )}
    </div>
  );
};

export default Input;
