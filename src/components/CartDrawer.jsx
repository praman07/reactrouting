import React from 'react';
import { ShoppingBag, X, Trash2, ChevronRight, Plus, Minus } from 'lucide-react';
import { useCart } from '../context/CartContext';

const VOLT = '#c6ff00';

const CartDrawer = () => {
  const { isCartOpen, setIsCartOpen, cartItems, updateQuantity, removeFromCart, cartTotal, clearCart } = useCart();

  if (!isCartOpen) return null;

  return (
    <div 
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        justifyContent: 'flex-end',
      }}
    >
      {/* Backdrop */}
      <div 
        onClick={() => setIsCartOpen(false)}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(2px)'
        }} 
      />

      {/* Drawer */}
      <div 
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '400px',
          backgroundColor: '#111',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          borderLeft: '1px solid rgba(255,255,255,0.1)',
          animation: 'slideIn 0.2s ease-out'
        }}
      >
        <style>
          {`
            @keyframes slideIn {
              from { transform: translateX(100%); }
              to { transform: translateX(0); }
            }
          `}
        </style>

        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '24px',
          borderBottom: '1px solid rgba(255,255,255,0.1)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <ShoppingBag className="w-5 h-5" style={{ color: VOLT }} />
            <h2 style={{ fontFamily: '"Syne", sans-serif', fontWeight: 700, fontSize: '1.25rem', color: '#fff' }}>
              Cart
            </h2>
            <span style={{
              backgroundColor: 'rgba(198,255,0,0.1)',
              color: VOLT,
              padding: '2px 8px',
              borderRadius: '999px',
              fontSize: '0.75rem',
              fontFamily: '"DM Sans", sans-serif',
              fontWeight: 500
            }}>
              {cartItems.length} items
            </span>
          </div>
          <button 
            onClick={() => setIsCartOpen(false)}
            style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer', padding: '4px' }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items List */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', color: '#888', marginTop: '40px', fontFamily: '"DM Sans", sans-serif' }}>
               Your cart is empty.
            </div>
          ) : (
            cartItems.map(item => (
              <div 
                key={item.id}
                style={{
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '16px',
                  padding: '16px',
                  display: 'flex',
                  gap: '16px',
                  backgroundColor: '#161616'
                }}
              >
                {/* Thumbnail */}
                <div style={{
                  backgroundColor: '#fff',
                  borderRadius: '12px',
                  width: '64px',
                  height: '64px',
                  padding: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <img src={item.image} alt={item.title} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                </div>

                {/* Info */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <p style={{
                    fontFamily: '"DM Sans", sans-serif',
                    fontSize: '0.875rem',
                    color: '#fff',
                    fontWeight: 500,
                    lineHeight: 1.2,
                    marginBottom: '8px',
                    display: '-webkit-box',
                    WebkitLineClamp: 1,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                  }}>
                    {item.title}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginBottom: '12px' }}>
                    <span style={{ fontFamily: '"Syne", sans-serif', fontWeight: 700, color: VOLT, fontSize: '1rem' }}>
                      ${item.price.toFixed(2)}
                    </span>
                    <span style={{ fontFamily: '"DM Sans", sans-serif', fontSize: '0.7rem', color: '#666' }}>
                      ${item.price.toFixed(2)} each
                    </span>
                  </div>

                  {/* Controls */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '999px',
                      padding: '4px 8px'
                    }}>
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', display: 'flex', padding: 0 }}
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span style={{ fontFamily: '"DM Sans", sans-serif', color: '#fff', fontSize: '0.875rem', width: '16px', textAlign: 'center' }}>
                        {item.qty}
                      </span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', display: 'flex', padding: 0 }}
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button 
                      onClick={() => removeFromCart(item.id)}
                      style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '4px' }}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div style={{
            borderTop: '1px solid rgba(255,255,255,0.1)',
            padding: '24px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <span style={{ fontFamily: '"DM Sans", sans-serif', color: '#888', fontSize: '0.875rem' }}>
                Total
              </span>
              <span style={{ fontFamily: '"Syne", sans-serif', fontWeight: 800, color: '#fff', fontSize: '1.5rem' }}>
                ${cartTotal.toFixed(2)}
              </span>
            </div>

            <button 
              onClick={() => {
                clearCart();
                setIsCartOpen(false);
                import('sonner').then(m => m.toast.success('Order placed! 🎉 (Demo)', {
                  style: { backgroundColor: '#1f2937', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' }
                }));
              }}
              style={{
              width: '100%',
              padding: '16px',
              backgroundColor: '#c6ff00',
              color: '#000',
              borderRadius: '12px',
              border: 'none',
              fontFamily: '"DM Sans", sans-serif',
              fontWeight: 600,
              fontSize: '1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              cursor: 'pointer',
              marginBottom: '16px'
            }}>
              Checkout <ChevronRight className="w-5 h-5" />
            </button>

            <button 
              onClick={() => { clearCart(); setIsCartOpen(false); }}
              style={{
                width: '100%',
                background: 'none',
                border: 'none',
                color: '#666',
                fontFamily: '"DM Sans", sans-serif',
                fontSize: '0.75rem',
                cursor: 'pointer'
              }}
            >
              Clear cart
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
