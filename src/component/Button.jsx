import React from 'react'

const Button = ({ className, size = "default", children,
  type = "button",
  disabled = false,
  onClick,}) => {
  const baseClasses = "relative overflow-hidden rounded-full font-medium transition-all active:scale-95";

  const sizeClasses = {
    sm: "px-4 py-1.5 text-sm",
    md: "px-6 py-2.5 text-base",
    lg: "px-8 py-3 text-lg",
  };

  // NEW: Default colors if no className is provided
  const defaultVariant = "bg-primary text-white hover:bg-opacity-90";

  // If you pass a className, it will add to/override the default
  const classes = `${baseClasses} ${sizeClasses[size]} ${className || defaultVariant}`;

  return (
    <button className={classes}
      type={type}
      disabled={disabled}
      onClick={onClick}
    
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
};

export default Button;

