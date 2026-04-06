import React from 'react';
import { Zap } from 'lucide-react';

const Logo = () => (
  <div className="flex items-center gap-2.5">
    <div
      className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
      style={{ backgroundColor: '#c6ff00' }}
    >
      <Zap className="w-5 h-5 text-black fill-black" strokeWidth={2.5} />
    </div>
    <span
      style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.125rem', letterSpacing: '-0.01em' }}
    >
      <span className="text-white">Sky</span>
      <span style={{ color: '#c6ff00' }}>Mart</span>
    </span>
  </div>
);

export default Logo;
