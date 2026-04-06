import React, { useEffect, useState } from 'react';
import { Star, ShoppingCart, Search, ChevronDown } from 'lucide-react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import MainLayout from '../components/MainLayout';
import { useCart } from '../context/CartContext';

const VOLT = '#c6ff00';

const StarRating = ({ rating }) => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
      {[1, 2, 3, 4, 5].map(i => (
        <Star
          key={i}
          className="w-3 h-3"
          style={{
            fill: i <= Math.round(rating?.rate || rating || 0) ? '#eab308' : 'none',
            stroke: i <= Math.round(rating?.rate || rating || 0) ? '#eab308' : '#555',
          }}
        />
      ))}
      <span style={{ fontFamily: '"DM Sans", sans-serif', fontSize: '0.75rem', color: '#666', marginLeft: '6px' }}>
        ({rating?.count || 0})
      </span>
    </div>
  );
};

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleAdd = () => {
    addToCart(product);
    toast.success(`${product.title.slice(0, 30)}... added!`, { icon: '🛒' });
  };

  return (
    <div
      onClick={() => navigate(`/product/${product.id}`)}
      style={{
        backgroundColor: '#111',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '24px',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        cursor: 'pointer',
        transition: 'transform 0.15s ease, box-shadow 0.15s ease',
        height: '100%',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.5)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Top White Section */}
      <div style={{
        backgroundColor: '#fff',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '240px',
        padding: '24px',
        borderBottomLeftRadius: '24px',
        borderBottomRightRadius: '24px'
      }}>
        {/* Gray pill Category Badge */}
        <span style={{
          position: 'absolute',
          top: '12px',
          left: '12px',
          backgroundColor: '#888',
          color: '#fff',
          borderRadius: '999px',
          padding: '4px 10px',
          fontFamily: '"DM Sans", sans-serif',
          fontSize: '0.65rem',
          fontWeight: 600,
          textTransform: 'capitalize',
        }}>
          {product.category}
        </span>

        {/* Product Image */}
        <img
          src={product.image}
          alt={product.title}
          style={{
            maxHeight: '140px',
            maxWidth: '100%',
            objectFit: 'contain',
          }}
          loading="lazy"
        />
      </div>

      {/* Bottom Dark Section */}
      <div style={{
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        flex: 1,
      }}>
        {/* Tiny Category Text */}
        <p style={{
          fontFamily: '"DM Sans", sans-serif',
          fontSize: '0.7rem',
          color: '#555',
          textTransform: 'capitalize',
          fontWeight: 500,
        }}>
          {product.category}
        </p>

        {/* Title */}
        <p style={{
          fontFamily: '"DM Sans", sans-serif',
          fontWeight: 600,
          fontSize: '0.875rem',
          color: '#fff',
          lineHeight: 1.4,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          minHeight: '40px',
        }}>
          {product.title}
        </p>

        {/* Rating */}
        <div style={{ marginTop: 'auto', marginBottom: '8px' }}>
          <StarRating rating={product.rating || { rate: 0, count: 0 }} />
        </div>

        <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.1)', margin: '8px 0' }} />

        {/* Price + Add Button */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <p style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '1.125rem',
            color: VOLT,
          }}>
            ${product.price}
          </p>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleAdd();
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 14px',
              backgroundColor: VOLT,
              color: '#000',
              borderRadius: '999px',
              fontFamily: '"DM Sans", sans-serif',
              fontWeight: 600,
              fontSize: '0.75rem',
              border: 'none',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

const ShopPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'All Categories';
  const sortOrder = searchParams.get('sort') || 'Featured';

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    Promise.all([
      fetch('https://fakestoreapi.com/products', { signal: controller.signal }).then(r => r.json()),
      fetch('https://fakestoreapi.com/products/categories', { signal: controller.signal }).then(r => r.json()),
    ])
      .then(([prods, cats]) => {
        clearTimeout(timeout);
        if (prods && prods.length > 0) {
          setProducts(prods);
          // format categories to match dropdown style if needed
          setCategories(cats);
        }
        setLoading(false);
      })
      .catch(() => {
        clearTimeout(timeout);
        // We will just leave it empty if offline, 
        // to simplify the flow and match genuine API fetch behavior.
        setLoading(false);
      });
    return () => clearTimeout(timeout);
  }, []);

  let filtered = products.filter(p => {
    const matchCat = activeCategory === 'All Categories' || p.category === activeCategory;
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  if (sortOrder === 'Highest Price') {
    filtered = filtered.sort((a, b) => b.price - a.price);
  } else if (sortOrder === 'Lowest Price') {
    filtered = filtered.sort((a, b) => a.price - b.price);
  }

  return (
    <MainLayout>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>

        {/* Header line */}
        <div style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '24px' }}>
          <h2 style={{ fontFamily: '"Syne", sans-serif', fontWeight: 700, fontSize: '2.25rem', color: '#fff', marginBottom: '8px' }}>
            All Products
          </h2>
          <p style={{ fontFamily: '"DM Sans", sans-serif', fontSize: '1rem', color: '#888' }}>
            {filtered.length} products found
          </p>
        </div>

        {/* Filter Bar */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px'
        }}>
          {/* Search Input */}
          <div style={{ position: 'relative', flex: 1 }}>
            <Search
              className="w-4 h-4"
              style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#555' }}
            />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search products..."
              style={{
                width: '100%',
                padding: '14px 14px 14px 44px',
                backgroundColor: '#111',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '12px',
                color: '#fff',
                fontFamily: '"DM Sans", sans-serif',
                fontSize: '0.9rem',
                outline: 'none',
              }}
            />
          </div>

          {/* Category Dropdown */}
          <div style={{ position: 'relative', width: '220px' }}>
            <select
              value={activeCategory}
              onChange={(e) => setSearchParams(prev => { prev.set('category', e.target.value); return prev; })}
              style={{
                width: '100%',
                padding: '14px 40px 14px 16px',
                backgroundColor: '#111',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '12px',
                color: '#ddd',
                fontFamily: '"DM Sans", sans-serif',
                fontSize: '0.9rem',
                outline: 'none',
                appearance: 'none',
                cursor: 'pointer'
              }}
            >
              <option value="All Categories" style={{ color: '#000' }}>All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat} style={{ color: '#000' }}>{cat}</option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', color: '#888', pointerEvents: 'none' }} />
          </div>

          {/* Sort Dropdown */}
          <div style={{ position: 'relative', width: '220px' }}>
            <select
              value={sortOrder}
              onChange={(e) => setSearchParams(prev => { prev.set('sort', e.target.value); return prev; })}
              style={{
                width: '100%',
                padding: '14px 40px 14px 16px',
                backgroundColor: '#111',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '12px',
                color: '#ddd',
                fontFamily: '"DM Sans", sans-serif',
                fontSize: '0.9rem',
                outline: 'none',
                appearance: 'none',
                cursor: 'pointer'
              }}
            >
              <option value="Featured" style={{ color: '#000' }}>Featured</option>
              <option value="Highest Price" style={{ color: '#000' }}>Highest Price</option>
              <option value="Lowest Price" style={{ color: '#000' }}>Lowest Price</option>
            </select>
            <ChevronDown className="w-4 h-4" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', color: '#888', pointerEvents: 'none' }} />
          </div>


        </div>

        {/* Products grid */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '80px 0', color: 'rgba(255,255,255,0.3)', fontFamily: 'var(--font-sans)' }}>
            Loading products...
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0', fontFamily: 'var(--font-sans)' }}>
            <p style={{ fontSize: '3rem', marginBottom: '12px' }}>🔍</p>
            <p style={{ color: 'rgba(255,255,255,0.4)' }}>No products found</p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            gap: '20px',
          }}>
            {filtered.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default ShopPage;
