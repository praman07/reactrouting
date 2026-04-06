import React, { useEffect, useState } from 'react';
import { ArrowRight, Package, TrendingUp, Star, Tag, Zap, Shield, ShoppingBag } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import MainLayout from '../components/MainLayout';
import { toast } from 'sonner';

const VOLT = '#c6ff00';

const CATEGORIES_MAP = {
  'electronics': { emoji: '💻', count: 12 },
  'jewelery': { emoji: '💎', count: 8 },
  "men's clothing": { emoji: '👕', count: 15 },
  "women's clothing": { emoji: '👗', count: 18 },
  "sports": { emoji: '⚽', count: 24 },
  "accessories": { emoji: '⌚', count: 10 }
};

const HorizontalProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      border: '1px solid rgba(255,255,255,0.06)',
      borderRadius: '20px',
      padding: '16px',
      backgroundColor: '#f9f9f9',
      justifyContent: 'space-between'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div style={{
          backgroundColor: '#fff',
          borderRadius: '12px',
          width: '64px',
          height: '64px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '8px'
        }}>
          <img src={product.image} alt={product.title} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {/* Title omitted intentionally as per screenshot or hidden for space? I'll add a short one */}
          <p style={{
            fontFamily: '"DM Sans", sans-serif',
            fontWeight: 600,
            fontSize: '0.875rem',
            color: '#111',
            lineHeight: 1.2,
            display: '-webkit-box',
            WebkitLineClamp: 1,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            maxWidth: '180px'
          }}>
            {product.title}
          </p>
          <div style={{ fontFamily: '"Syne", sans-serif', fontWeight: 700, fontSize: '1rem', color: '#a3d100' }}>
            ${product.price}
          </div>
        </div>
      </div>
      <button
        onClick={() => {
          addToCart(product);
          toast.success('Added to bag');
        }}
        style={{
          width: '40px',
          height: '40px',
          borderRadius: '12px',
          backgroundColor: 'rgba(198,255,0,0.15)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: 'none',
          cursor: 'pointer',
          color: '#84CC16'
        }}>
        <ShoppingBag className="w-4 h-4" />
      </button>
    </div>
  );
};

const HomePage = () => {
  const { user } = useAuth();
  const { cartItems, cartTotal } = useCart();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products?limit=8')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.log(err));
  }, []);

  const topRated = products.slice(0, 4);
  const newArrivals = products.slice(4, 8);

  return (
    <MainLayout>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>

        {/* Top Hero Container */}
        <div style={{
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '24px',
          padding: '56px 48px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: '#0d0d0d'
        }}>
          {/* Subtle Grid Background */}
          <div style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
            maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)',
            pointerEvents: 'none'
          }} />

          {/* Left Hero Content */}
          <div style={{ position: 'relative', zIndex: 10, maxWidth: '600px' }}>
            <p style={{ fontFamily: '"DM Sans", sans-serif', fontWeight: 600, fontSize: '0.8rem', color: '#a3d100', letterSpacing: '0.05em', marginBottom: '16px', textTransform: 'uppercase' }}>
              GOOD AFTERNOON 👋
            </p>
            <h1 style={{ fontFamily: '"Syne", sans-serif', fontWeight: 700, fontSize: '3.5rem', lineHeight: 1.1, color: '#fff', marginBottom: '20px' }}>
              Welcome back,<br />
              <span style={{ color: VOLT }}>{user?.fullName?.split(' ')[0] || 'User'}!</span>
            </h1>
            <p style={{ fontFamily: '"DM Sans", sans-serif', fontSize: '1.05rem', color: 'rgba(255,255,255,0.5)', marginBottom: '32px', lineHeight: 1.5, maxWidth: '450px' }}>
              Discover today's picks — hand-curated products across electronics, fashion, and more.
            </p>
            <div style={{ display: 'flex', gap: '16px' }}>
              <button onClick={() => navigate('/shop')} style={{
                backgroundColor: VOLT,
                color: '#000',
                borderRadius: '999px',
                padding: '14px 28px',
                fontFamily: '"DM Sans", sans-serif',
                fontWeight: 600,
                fontSize: '0.9375rem',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer'
              }}>
                Shop Now <ArrowRight className="w-4 h-4" />
              </button>
              <button onClick={() => navigate('/shop')} style={{
                backgroundColor: 'transparent',
                color: '#fff',
                borderRadius: '999px',
                padding: '14px 28px',
                fontFamily: '"DM Sans", sans-serif',
                fontWeight: 500,
                fontSize: '0.9375rem',
                border: '1px solid rgba(255,255,255,0.15)',
                cursor: 'pointer'
              }}>
                View All Products
              </button>
            </div>
          </div>

          {/* Right Hero Stats */}
          <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{
              backgroundColor: 'rgba(163,230,53,0.05)',
              border: '1px solid rgba(163,230,53,0.15)',
              borderRadius: '20px',
              padding: '24px 32px',
              textAlign: 'center'
            }}>
              <p style={{ fontFamily: '"Syne", sans-serif', fontWeight: 800, fontSize: '2.5rem', color: '#A3E635', lineHeight: 1 }}>
                20+
              </p>
              <p style={{ fontFamily: '"DM Sans", sans-serif', fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', marginTop: '4px' }}>
                Products Available
              </p>
            </div>
            <div style={{
              backgroundColor: 'transparent',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '20px',
              padding: '24px 32px',
              textAlign: 'center'
            }}>
              <p style={{ fontFamily: '"Syne", sans-serif', fontWeight: 800, fontSize: '2.5rem', color: '#fff', lineHeight: 1 }}>
                Free
              </p>
              <p style={{ fontFamily: '"DM Sans", sans-serif', fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', marginTop: '4px' }}>
                Delivery on ₹999+
              </p>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
          {[
            {
              icon: Package,
              bgColor: 'rgba(163,230,53,0.1)',
              iconColor: '#A3E635',
              value: cartItems.length,
              label: 'Cart Items',
              sub: 'In your bag'
            },
            {
              icon: TrendingUp,
              bgColor: 'rgba(56,189,248,0.1)',
              iconColor: '#38BDF8',
              value: `$${cartTotal.toFixed(2)}`,
              label: 'Cart Value',
              sub: 'Ready to checkout'
            },
            {
              icon: Star,
              bgColor: 'rgba(250,204,21,0.1)',
              iconColor: '#FACC15',
              value: '5',
              label: 'Top Products',
              sub: 'Highly rated'
            },
            {
              icon: Tag,
              bgColor: 'rgba(192,132,252,0.1)',
              iconColor: '#C084FC',
              value: '6',
              label: 'Categories',
              sub: 'To explore'
            }
          ].map((s, idx) => (
            <div key={idx} style={{
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '20px',
              padding: '24px',
              backgroundColor: '#111',
              display: 'flex',
              alignItems: 'center',
              gap: '20px'
            }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                backgroundColor: s.bgColor,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <s.icon style={{ width: '20px', height: '20px', color: s.iconColor }} />
              </div>
              <div>
                <p style={{ fontFamily: '"Syne", sans-serif', fontWeight: 700, fontSize: '1.25rem', color: '#fff', lineHeight: 1.2 }}>
                  {s.value}
                </p>
                <p style={{ fontFamily: '"DM Sans", sans-serif', fontWeight: 500, fontSize: '0.875rem', color: 'rgba(255,255,255,0.6)', marginTop: '2px' }}>
                  {s.label}
                </p>
                <p style={{ fontFamily: '"DM Sans", sans-serif', fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)', marginTop: '2px' }}>
                  {s.sub}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Shop by Category */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h2 style={{ fontFamily: '"Syne", sans-serif', fontWeight: 700, fontSize: '1.5rem', color: '#fff' }}>Shop by Category</h2>
            <Link to="/shop" style={{ fontFamily: '"DM Sans", sans-serif', fontSize: '0.9rem', color: VOLT, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
              View All <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '16px' }}>
            {Object.keys(CATEGORIES_MAP).map(cat => {
              const info = CATEGORIES_MAP[cat];
              return (
                <Link key={cat} to={`/shop?category=${encodeURIComponent(cat)}`} style={{
                  backgroundColor: '#f9f9f9',
                  borderRadius: '20px',
                  padding: '32px 16px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '12px',
                  textDecoration: 'none'
                }}>
                  <div style={{ fontSize: '3rem', lh: 1 }}>{info.emoji}</div>
                  <p style={{ fontFamily: '"DM Sans", sans-serif', fontWeight: 600, fontSize: '0.875rem', color: '#111', textTransform: 'capitalize' }}>
                    {cat}
                  </p>
                  {/* Item count text in secondary style */}
                  <p style={{ fontFamily: '"DM Sans", sans-serif', fontSize: '0.75rem', color: '#777' }}>
                    {info.count} items
                  </p>
                </Link>
              )
            })}
          </div>
        </div>

        {/* Two Column Products */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
          {/* Top Rated */}
          <div>
            <h2 style={{ fontFamily: '"Syne", sans-serif', fontWeight: 700, fontSize: '1.5rem', color: '#fff', marginBottom: '24px' }}>
              Top Rated
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {topRated.map(p => <HorizontalProductCard key={p.id} product={p} />)}
            </div>
          </div>

          {/* New Arrivals */}
          <div>
            <h2 style={{ fontFamily: '"Syne", sans-serif', fontWeight: 700, fontSize: '1.5rem', color: '#fff', marginBottom: '24px' }}>
              New Arrivals
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {newArrivals.map(p => <HorizontalProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </div>

        {/* Feature Highlights bottom */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
          {[
            { icon: Zap, title: 'Fast Delivery', sub: 'Same-day on select items', color: VOLT },
            { icon: Shield, title: 'Secure Payments', sub: '100% encrypted checkout', color: '#38BDF8' },
            { icon: Tag, title: 'Best Prices', sub: 'Price-match guarantee', color: '#34D399' }
          ].map((ft, idx) => (
            <div key={idx} style={{
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '20px',
              padding: '24px',
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              backgroundColor: '#111'
            }}>
              <ft.icon style={{ width: '28px', height: '28px', color: ft.color, flexShrink: 0 }} />
              <div>
                <p style={{ fontFamily: '"DM Sans", sans-serif', fontWeight: 600, fontSize: '0.9375rem', color: '#fff', marginBottom: '4px' }}>
                  {ft.title}
                </p>
                <p style={{ fontFamily: '"DM Sans", sans-serif', fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>
                  {ft.sub}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </MainLayout>
  );
};

export default HomePage;
