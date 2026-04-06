import React from 'react';

const VOLT = '#c6ff00';

const Footer = () => {
  return (
    <footer style={{
      borderTop: '1px solid rgba(255,255,255,0.06)',
      padding: '48px 32px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
      backgroundColor: '#0a0a0a',
    }}>
      <h2 style={{
        fontFamily: '"Syne", sans-serif',
        fontWeight: 700,
        fontSize: '1.25rem',
        color: VOLT,
        letterSpacing: '0.02em',
      }}>
        SkyMart
      </h2>
      <p style={{
        fontFamily: '"DM Sans", sans-serif',
        fontSize: '0.75rem',
        color: 'rgba(255,255,255,0.4)',
      }}>
        © 2025 SkyMart • Built with React + Redux + TanStack Query
      </p>
    </footer>
  );
};

export default Footer;
