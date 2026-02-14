import React from 'react';

/**
 * Badge Component
 * Display status, category, or label badges
 */
const Badge = ({ 
  children, 
  variant = 'default', 
  size = 'md',
  className = '' 
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-full';

  const variantClasses = {
    default: 'bg-gray-100 text-gray-800',
    exam: 'bg-red-100 text-exam border border-exam',
    holiday: 'bg-green-100 text-holiday border border-holiday',
    activity: 'bg-blue-100 text-activity border border-activity',
    meeting: 'bg-yellow-100 text-meeting border border-meeting',
    deadline: 'bg-orange-100 text-deadline border border-deadline',
    ramadan: 'bg-amber-100 text-ramadan border border-ramadan',
    conflict: 'bg-red-100 text-red-800 border border-red-300'
  };

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-base'
  };

  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  return (
    <span className={classes}>
      {children}
    </span>
  );
};

export default Badge;
