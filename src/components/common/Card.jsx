import React from 'react';

/**
 * Card Component
 * Reusable card container
 */
const Card = ({ 
  children, 
  className = '', 
  padding = 'md',
  hover = false,
  onClick 
}) => {
  const baseClasses = 'bg-white rounded-lg shadow';
  
  const paddingClasses = {
    none: '',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6'
  };

  const hoverClasses = hover ? 'hover:shadow-lg transition-shadow duration-200 cursor-pointer' : '';
  const clickable = onClick ? 'cursor-pointer' : '';

  const classes = `${baseClasses} ${paddingClasses[padding]} ${hoverClasses} ${clickable} ${className}`;

  return (
    <div className={classes} onClick={onClick}>
      {children}
    </div>
  );
};

export default Card;
