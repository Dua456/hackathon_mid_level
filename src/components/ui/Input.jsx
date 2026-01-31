import React from 'react';

const Input = ({ label, id, type = 'text', placeholder, value, onChange, error, required = false, className = '', icon: Icon, ...props }) => {
  if (Icon) {
    return (
      <div className="form-group">
        {label && (
          <label htmlFor={id} className="form-label">
            {label} {required && <span className="text-red-600">*</span>}
          </label>
        )}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Icon className="h-5 w-5 text-gray-400" />
          </div>
          <input
            id={id}
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            required={required}
            className={`input-field pl-10 ${error ? 'error' : ''} ${className}`}
            {...props}
          />
        </div>
        {error && <p className="form-error">{error}</p>}
      </div>
    );
  } else {
    return (
      <div className="form-group">
        {label && (
          <label htmlFor={id} className="form-label">
            {label} {required && <span className="text-red-600">*</span>}
          </label>
        )}
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          className={`input-field ${error ? 'error' : ''} ${className}`}
          {...props}
        />
        {error && <p className="form-error">{error}</p>}
      </div>
    );
  }
};

export default Input;