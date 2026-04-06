import React from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../components/MainLayout';
import { Zap, Package, Users, Star, Truck, ShieldCheck, Heart, ArrowRight } from 'lucide-react';

const VOLT = '#c6ff00';

const AboutPage = () => {
  const navigate = useNavigate();

  return (
    <MainLayout>
      <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '80px', paddingTop: '40px', paddingBottom: '80px' }}>
        
        {/* Header section */}
        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{
            width: '64px', height: '64px', borderRadius: '50%', backgroundColor: VOLT,
            display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px'
          }}>
            <Zap style={{ width: '32px', height: '32px', fill: '#000', color: '#000' }} />
          </div>
          <h1 style={{ fontFamily: '"Syne", sans-serif', fontWeight: 800, fontSize: '3.5rem', marginBottom: '16px', color: '#fff' }}>
            About <span style={{ color: VOLT }}>SkyMart</span>
          </h1>
          <p style={{ fontFamily: '"DM Sans", sans-serif', fontSize: '1.125rem', color: 'rgba(255,255,255,0.6)', maxWidth: '600px', lineHeight: 1.6 }}>
            SkyMart is a next-generation e-commerce platform built to make online shopping fast, fair, and enjoyable — for everyone.
          </p>
        </div>

        {/* Stats Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
          {[
            { icon: Package, value: '20K+', label: 'Products' },
            { icon: Users, value: '50K+', label: 'Happy Customers' },
            { icon: Star, value: '4.9', label: 'Avg. Rating' },
            { icon: Truck, value: '99%', label: 'On-time Delivery' },
          ].map((stat, i) => (
            <div key={i} style={{
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '16px',
              padding: '32px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              backgroundColor: 'transparent'
            }}>
              <stat.icon style={{ width: '24px', height: '24px', color: VOLT, marginBottom: '16px' }} />
              <p style={{ fontFamily: '"Syne", sans-serif', fontWeight: 800, fontSize: '2rem', color: '#fff', marginBottom: '8px' }}>
                {stat.value}
              </p>
              <p style={{ fontFamily: '"DM Sans", sans-serif', fontSize: '0.875rem', color: 'rgba(255,255,255,0.4)', textAlign: 'center' }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Our Story */}
        <div style={{
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '24px',
          padding: '48px',
          backgroundColor: '#111'
        }}>
          <h2 style={{ fontFamily: '"Syne", sans-serif', fontWeight: 700, fontSize: '1.75rem', color: '#fff', marginBottom: '24px' }}>
            Our Story
          </h2>
          <div style={{ fontFamily: '"DM Sans", sans-serif', fontSize: '1rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <p>
              SkyMart started in 2022 as a small side project — two engineers tired of bloated, slow e-commerce experiences. We asked ourselves: what if shopping online was actually <em>enjoyable</em>?
            </p>
            <p>
              Three years later, SkyMart serves over 50,000 customers across the country. We stock electronics, fashion, jewelry, and everyday essentials — all at prices that don't require a second mortgage.
            </p>
            <p>
              We're still the same team at heart: obsessed with speed, transparency, and making you feel good about every purchase you make here.
            </p>
          </div>
        </div>

        {/* What We Stand For */}
        <div>
          <h2 style={{ fontFamily: '"Syne", sans-serif', fontWeight: 700, fontSize: '1.75rem', color: '#fff', marginBottom: '32px', textAlign: 'center' }}>
            What We Stand For
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
            {[
              { icon: ShieldCheck, title: 'Trust', desc: 'Every product is verified for quality and authenticity before listing.' },
              { icon: Truck, title: 'Speed', desc: 'We obsess over delivery times so your orders arrive when promised.' },
              { icon: Heart, title: 'Community', desc: 'Built around real customer feedback, not just business metrics.' },
              { icon: Star, title: 'Quality', desc: 'We curate the best — no filler, no junk, just great products.' },
            ].map((v, i) => (
              <div key={i} style={{
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '16px',
                padding: '32px',
                display: 'flex',
                gap: '24px',
                alignItems: 'flex-start',
                backgroundColor: '#111'
              }}>
                <div style={{
                  backgroundColor: 'rgba(255,255,255,0.05)',
                  borderRadius: '12px',
                  width: '48px', height: '48px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                }}>
                  <v.icon style={{ width: '20px', height: '20px', color: VOLT }} />
                </div>
                <div>
                  <h3 style={{ fontFamily: '"Syne", sans-serif', fontWeight: 700, fontSize: '1.25rem', color: '#fff', marginBottom: '8px' }}>
                    {v.title}
                  </h3>
                  <p style={{ fontFamily: '"DM Sans", sans-serif', fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>
                    {v.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Meet the Team */}
        <div>
          <h2 style={{ fontFamily: '"Syne", sans-serif', fontWeight: 700, fontSize: '1.75rem', color: '#fff', marginBottom: '32px', textAlign: 'center' }}>
            Meet the Team
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
            {[
              { init: 'A', name: 'Aryan Shah', role: 'Founder & CEO', color: '#d9f99d' },
              { init: 'P', name: 'Priya Mehta', role: 'Head of Product', color: '#7dd3fc' },
              { init: 'R', name: 'Rohan Verma', role: 'Lead Engineer', color: '#c084fc' },
              { init: 'S', name: 'Sneha Kapoor', role: 'Design Director', color: '#fca5a5' },
            ].map((member, i) => (
              <div key={i} style={{
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '16px',
                padding: '32px 16px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                backgroundColor: '#111'
              }}>
                <div style={{
                  width: '64px', height: '64px', borderRadius: '50%', backgroundColor: member.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px',
                  fontFamily: '"Syne", sans-serif', fontWeight: 800, fontSize: '1.5rem', color: '#000'
                }}>
                  {member.init}
                </div>
                <h3 style={{ fontFamily: '"DM Sans", sans-serif', fontWeight: 700, fontSize: '1rem', color: '#fff', marginBottom: '4px' }}>
                  {member.name}
                </h3>
                <p style={{ fontFamily: '"DM Sans", sans-serif', fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)' }}>
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Action CTA */}
        <div style={{
          border: '1px solid rgba(255,255,255,0.05)',
          borderRadius: '24px',
          padding: '64px 32px',
          backgroundColor: '#111',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center'
        }}>
          <h2 style={{ fontFamily: '"Syne", sans-serif', fontWeight: 700, fontSize: '2rem', color: '#fff', marginBottom: '16px' }}>
            Ready to shop?
          </h2>
          <p style={{ fontFamily: '"DM Sans", sans-serif', fontSize: '1rem', color: 'rgba(255,255,255,0.5)', marginBottom: '32px' }}>
            Explore thousands of products at unbeatable prices.
          </p>
          <button 
            onClick={() => navigate('/shop')}
            style={{
              padding: '16px 32px',
              backgroundColor: VOLT,
              color: '#000',
              borderRadius: '999px',
              border: 'none',
              fontFamily: '"DM Sans", sans-serif',
              fontWeight: 600,
              fontSize: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              cursor: 'pointer'
            }}
          >
            Browse Products <ArrowRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </MainLayout>
  );
};

export default AboutPage;
