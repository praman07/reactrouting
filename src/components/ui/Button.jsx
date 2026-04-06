import React from 'react';
import { Loader2 } from 'lucide-react';

const Button = ({ children, variant = 'primary', isLoading = false, className = '', ...props }) => {
  const base = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    width: '100%',
    padding: '14px 24px',
    borderRadius: '12px',
    fontFamily: 'DM Sans, sans-serif',
    fontWeight: 600,
    fontSize: '0.9375rem',
    cursor: isLoading ? 'not-allowed' : 'pointer',
    transition: 'all 0.15s ease',
    border: 'none',
    outline: 'none',
  };

  const variants = {
    primary: {
      backgroundColor: '#c6ff00',
      color: '#000000',
    },
    ghost: {
      backgroundColor: 'transparent',
      color: '#ffffff',
      border: '1px solid rgba(255,255,255,0.15)',
    },
  };

  return (
    <button
      style={{ ...base, ...variants[variant], opacity: isLoading ? 0.7 : 1 }}
      disabled={isLoading}
      className={className}
      {...props}
    >
      {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : children}
    </button>
  );
};

export default Button;
