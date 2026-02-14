import React from 'react';

/**
 * Checkbox Component
 * Reusable checkbox with label
 */
const Checkbox = ({ 
  label, 
  checked, 
  onChange, 
  disabled = false,
  className = '' 
}) => {
  return (
    <label className={`flex items-center cursor-pointer ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}>
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-2 focus:ring-primary cursor-pointer disabled:cursor-not-allowed"
      />
      {label && (
        <span className="ml-2 text-sm text-gray-700">{label}</span>
      )}
    </label>
  );
};

export default Checkbox;
