import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

const Input = React.forwardRef(({ label, icon: Icon, type = 'text', error, id, ...props }, ref) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label
          htmlFor={id}
          style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.8125rem', fontWeight: 500, color: '#888' }}
        >
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {Icon && (
          <Icon
            className="absolute left-3.5 w-4 h-4 pointer-events-none"
            style={{ color: '#555' }}
          />
        )}
        <input
          id={id}
          ref={ref}
          type={isPassword ? (showPassword ? 'text' : 'password') : type}
          style={{
            width: '100%',
            backgroundColor: '#1a1a1a',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '12px',
            padding: '12px 14px',
            paddingLeft: Icon ? '38px' : '14px',
            paddingRight: isPassword ? '42px' : '14px',
            color: '#ffffff',
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '0.9375rem',
            outline: 'none',
            transition: 'border-color 0.15s ease',
          }}
          onFocus={e => { e.target.style.borderColor = '#c6ff00'; }}
          onBlur={e => { e.target.style.borderColor = error ? 'rgba(239,68,68,0.5)' : 'rgba(255,255,255,0.1)'; }}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3.5 cursor-pointer"
            style={{ color: '#555', background: 'none', border: 'none' }}
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      </div>
      {error && (
        <span style={{ color: '#ef4444', fontSize: '0.75rem', fontFamily: 'DM Sans, sans-serif' }}>
          {error}
        </span>
      )}
    </div>
  );
});

Input.displayName = 'Input';
export default Input;
