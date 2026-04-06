import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, ShoppingCart, Heart, Truck, ShieldCheck, RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';
import MainLayout from '../components/MainLayout';
import { useCart } from '../context/CartContext';

const VOLT = '#c6ff00';

const FALLBACK_PRODUCT = {
  id: 1,
  title: "Smart Watch Series 5",
  price: 299.99,
  category: "electronics",
  rating: { rate: 4.2, count: 85 },
  image: "https://fakestoreapi.com/img/81Zt42ioCgL._AC_SX679_.jpg",
  description: "Advanced smartwatch with health monitoring, GPS, and water resistance. Stay connected and track your fitness goals."
};

const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cartItems, addToCart, removeFromCart, updateQuantity, setIsCartOpen } = useCart();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    // Fetch product details
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(r => r.json())
      .then(data => {
        if (data) {
          setProduct(data);
          // Fetch related
          fetch(`https://fakestoreapi.com/products/category/${data.category}?limit=5`)
            .then(r => r.json())
            .then(cats => setRelated(cats.filter(p => p.id !== data.id).slice(0, 5)))
            .catch(() => setRelated([]));
        } else {
          setProduct(FALLBACK_PRODUCT);
        }
      })
      .catch(() => {
        setProduct(FALLBACK_PRODUCT);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <MainLayout>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontFamily: '"DM Sans", sans-serif' }}>Loading product details...</p>
        </div>
      </MainLayout>
    );
  }

  if (!product) return null;

  return (
    <MainLayout>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '64px' }}>

        {/* Top Section: Product Details */}
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '48px', alignItems: 'start' }}>

          {/* Left: Image Box */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '24px',
            padding: '48px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            aspectRatio: '1',
          }}>
            <img
              src={product.image}
              alt={product.title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
              }}
            />
          </div>

          {/* Right: Details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

            {/* Category badge */}
            <span style={{
              alignSelf: 'flex-start',
              backgroundColor: 'rgba(163,230,53,0.1)',
              color: '#A3E635', // Olive voltish
              border: '1px solid rgba(163,230,53,0.2)',
              borderRadius: '999px',
              padding: '6px 16px',
              fontFamily: '"DM Sans", sans-serif',
              fontSize: '0.75rem',
              fontWeight: 600,
              textTransform: 'capitalize',
            }}>
              {product.category}
            </span>

            {/* Title */}
            <h1 style={{
              fontFamily: '"Syne", sans-serif',
              fontWeight: 700,
              fontSize: '2.5rem',
              lineHeight: 1.2,
              color: '#fff',
            }}>
              {product.title}
            </h1>

            {/* Rating */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ display: 'flex', gap: '4px' }}>
                {[1, 2, 3, 4, 5].map(i => (
                  <Star
                    key={i}
                    className="w-4 h-4"
                    style={{
                      fill: i <= Math.round(product.rating?.rate || 0) ? '#eab308' : 'none',
                      stroke: i <= Math.round(product.rating?.rate || 0) ? '#eab308' : '#555',
                    }}
                  />
                ))}
              </div>
              <div style={{ fontFamily: '"DM Sans", sans-serif', fontSize: '0.875rem', display: 'flex', gap: '8px' }}>
                <span style={{ color: '#fff', fontWeight: 600 }}>{product.rating?.rate || 0}</span>
                <span style={{ color: 'rgba(255,255,255,0.4)' }}>({product.rating?.count || 0} reviews)</span>
              </div>
            </div>

            <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '4px 0' }} />

            {/* Price */}
            <div style={{
              fontFamily: '"Syne", sans-serif',
              fontWeight: 700,
              fontSize: '3rem',
              color: VOLT,
            }}>
              ${product.price}
            </div>

            <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '4px 0' }} />

            {/* Description */}
            <p style={{
              fontFamily: '"DM Sans", sans-serif',
              fontSize: '0.9375rem',
              color: 'rgba(255,255,255,0.6)',
              lineHeight: 1.6,
            }}>
              {product.description}
            </p>

            {/* Actions: Add to Cart & Wishlist */}
            {(() => {
              const cartItem = cartItems.find(item => item.id === product.id);

              if (cartItem) {
                return (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '8px' }}>
                    {/* In cart stepper */}
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '16px',
                      padding: '16px 20px'
                    }}>
                      <span style={{ color: 'rgba(255,255,255,0.6)', fontFamily: '"DM Sans", sans-serif', fontSize: '0.9rem' }}>
                        In cart:
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <button
                          onClick={() => {
                            if (cartItem.qty <= 1) {
                              removeFromCart(product.id);
                            } else {
                              updateQuantity(product.id, -1);
                            }
                          }}
                          style={{ background: 'none', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '50%', width: '32px', height: '32px', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                        >
                          -
                        </button>
                        <span style={{ fontFamily: '"DM Sans", sans-serif', color: '#fff', fontSize: '1rem', width: '20px', textAlign: 'center' }}>
                          {cartItem.qty}
                        </span>
                        <button
                          onClick={() => updateQuantity(product.id, 1)}
                          style={{ background: 'none', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '50%', width: '32px', height: '32px', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Added row */}
                    <div style={{ display: 'flex', gap: '16px' }}>
                      <button style={{
                        flex: 1, backgroundColor: '#1a2e1a', color: '#A3E635', borderRadius: '16px',
                        padding: '16px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px',
                        border: 'none', cursor: 'default', fontWeight: 600, fontFamily: '"DM Sans", sans-serif'
                      }}>
                        ✓ Added to Cart
                      </button>
                      <button
                        style={{
                          width: '56px', height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                          backgroundColor: 'transparent', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px',
                          color: 'rgba(255,255,255,0.5)', cursor: 'pointer', transition: 'all 0.2s ease',
                        }}
                      >
                        <Heart className="w-5 h-5" />
                      </button>
                    </div>

                    {/* View Cart button */}
                    <button
                      onClick={() => setIsCartOpen(true)}
                      style={{
                        width: '100%', backgroundColor: 'transparent', border: '1px solid rgba(255,255,255,0.05)',
                        color: '#fff', padding: '16px', borderRadius: '16px', cursor: 'pointer',
                        fontFamily: '"DM Sans", sans-serif', fontWeight: 500, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px'
                      }}
                    >
                      View Cart &rarr;
                    </button>

                  </div>
                );
              }

              return (
                <div style={{ display: 'flex', gap: '16px', marginTop: '8px' }}>
                  <button
                    onClick={() => {
                      addToCart(product);
                      toast.success(`${product.title.slice(0, 30)}... added to your box!`, { icon: '🛒' });
                    }}
                    style={{
                      flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                      backgroundColor: VOLT, color: '#000', borderRadius: '16px', padding: '16px',
                      fontFamily: '"DM Sans", sans-serif', fontWeight: 600, fontSize: '1rem', border: 'none', cursor: 'pointer'
                    }}
                  >
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart
                  </button>

                  <button
                    style={{
                      width: '56px', height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      backgroundColor: 'transparent', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px',
                      color: 'rgba(255,255,255,0.5)', cursor: 'pointer', transition: 'all 0.2s ease',
                    }}
                  >
                    <Heart className="w-5 h-5" />
                  </button>
                </div>
              );
            })()}

            {/* Feature Boxes */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginTop: '16px' }}>
              {[
                { icon: Truck, title: 'Free Delivery', sub: 'On orders $50+' },
                { icon: ShieldCheck, title: 'Secure Pay', sub: '256-bit SSL' },
                { icon: RefreshCw, title: 'Easy Returns', sub: '30-day policy' },
              ].map((ft, idx) => (
                <div key={idx} style={{
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '16px',
                  padding: '16px 12px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  textAlign: 'center',
                }}>
                  <ft.icon className="w-5 h-5" style={{ color: VOLT }} />
                  <p style={{ fontFamily: '"DM Sans", sans-serif', fontWeight: 600, fontSize: '0.75rem', color: '#fff' }}>{ft.title}</p>
                  <p style={{ fontFamily: '"DM Sans", sans-serif', fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)' }}>{ft.sub}</p>
                </div>
              ))}
            </div>

            {/* Pagination Navigation */}
            <div style={{ display: 'flex', gap: '16px', marginTop: '8px' }}>
              <button
                onClick={() => navigate(`/product/${Math.max(1, parseInt(id) - 1)}`)}
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  backgroundColor: 'rgba(255,255,255,0.08)',
                  color: '#fff',
                  borderRadius: '16px',
                  padding: '16px',
                  fontFamily: '"DM Sans", sans-serif',
                  fontWeight: 500,
                  fontSize: '0.9rem',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s ease',
                }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.12)'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.08)'}
              >
                <ChevronLeft className="w-4 h-4 ml-[-4px]" />
                Previous
              </button>

              <button
                onClick={() => navigate(`/product/${parseInt(id) + 1}`)}
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  backgroundColor: VOLT,
                  color: '#000',
                  borderRadius: '16px',
                  padding: '16px',
                  fontFamily: '"DM Sans", sans-serif',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'opacity 0.2s ease',
                }}
              >
                Next
                <ChevronRight className="w-4 h-4 mr-[-4px]" />
              </button>
            </div>

          </div>
        </div>

        {/* Bottom Section: Related Products */}
        {related.length > 0 && (
          <div style={{ marginTop: '32px' }}>
            <h2 style={{
              fontFamily: '"Syne", sans-serif',
              fontWeight: 700,
              fontSize: '1.75rem',
              color: '#fff',
              marginBottom: '24px',
            }}>
              Related Products
            </h2>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, 1fr)',
              gap: '20px',
            }}>
              {related.map(p => (
                <div key={p.id} onClick={() => navigate(`/product/${p.id}`)} style={{
                  backgroundColor: '#111',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '16px',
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
                    height: '160px', /* slightly shorter for related */
                    padding: '24px',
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
                      {p.category}
                    </span>
                    <img
                      src={p.image}
                      alt={p.title}
                      style={{
                        maxHeight: '110px',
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
                    <p style={{
                      fontFamily: '"DM Sans", sans-serif',
                      fontSize: '0.7rem',
                      color: '#555',
                      textTransform: 'capitalize',
                      fontWeight: 500,
                    }}>
                      {p.category}
                    </p>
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
                      {p.title}
                    </p>
                    <div style={{ marginTop: 'auto', marginBottom: '8px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
                        {[1, 2, 3, 4, 5].map(i => (
                          <Star
                            key={i}
                            className="w-3 h-3"
                            style={{
                              fill: i <= Math.round(p.rating?.rate || 0) ? '#eab308' : 'none',
                              stroke: i <= Math.round(p.rating?.rate || 0) ? '#eab308' : '#555',
                            }}
                          />
                        ))}
                        <span style={{ fontFamily: '"DM Sans", sans-serif', fontSize: '0.75rem', color: '#666', marginLeft: '6px' }}>
                          ({p.rating?.count || 0})
                        </span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <p style={{
                        fontFamily: '"Syne", sans-serif',
                        fontWeight: 700,
                        fontSize: '1.125rem',
                        color: VOLT,
                      }}>
                        ${p.price}
                      </p>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(p);
                          toast.success(`${p.title.slice(0, 30)}... added to your box!`, { icon: '🛒' });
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
                        <ShoppingCart className="w-3 h-3" />
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default ProductDetailsPage;
