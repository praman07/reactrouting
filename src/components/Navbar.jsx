import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { ShoppingCart, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import Logo from './ui/Logo';

const VOLT = '#c6ff00';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartItems, setIsCartOpen } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      backgroundColor: 'rgba(10,10,10,0.85)',
      backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
      padding: '0 32px',
      height: '64px',
      display: 'flex',
      alignItems: 'center',
    }}>
      <div style={{
        maxWidth: '1280px',
        width: '100%',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        {/* Logo */}
        <Logo />

        {/* Center nav links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {[
            { name: 'Home', path: '/home' },
            { name: 'Shop', path: '/shop' },
            { name: 'About', path: '/about' },
          ].map(link => (
            <NavLink
              key={link.name}
              to={link.path}
              style={({ isActive }) => ({
                fontFamily: '"DM Sans", sans-serif',
                fontWeight: 500,
                fontSize: '0.9375rem',
                color: isActive ? VOLT : 'rgba(255,255,255,0.6)',
                textDecoration: 'none',
                padding: '6px 14px',
                borderRadius: '8px',
                transition: 'color 0.15s ease',
              })}
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Right section */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {/* User badge */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            backgroundColor: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '999px',
            padding: '6px 14px 6px 6px',
          }}>
            <div style={{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              backgroundColor: VOLT,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: '"Syne", sans-serif',
              fontWeight: 700,
              fontSize: '0.75rem',
              color: '#000',
              flexShrink: 0,
            }}>
              {user?.fullName?.charAt(0)?.toUpperCase() || 'U'}
            </div>
            <span style={{
              fontFamily: '"DM Sans", sans-serif',
              fontWeight: 500,
              fontSize: '0.875rem',
              color: '#fff',
            }}>
              {user?.fullName || 'User'}
            </span>
          </div>

          {/* Cart */}
          <button
            onClick={() => setIsCartOpen(true)}
            style={{
              position: 'relative',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'rgba(255,255,255,0.6)',
              padding: '4px',
              display: 'flex',
            }}
          >
            <ShoppingCart className="w-5 h-5" />
            {cartItems.length > 0 && (
              <span style={{
                position: 'absolute',
                top: '-4px',
                right: '-4px',
                backgroundColor: VOLT,
                color: '#000',
                fontSize: '0.625rem',
                fontWeight: 700,
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                {cartItems.length}
              </span>
            )}
          </button>

          {/* Logout */}
          <button
            onClick={handleLogout}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'rgba(255,255,255,0.5)',
              padding: '4px',
              display: 'flex',
            }}
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
