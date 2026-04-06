import React from 'react';
import { useForm } from 'react-hook-form';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { toast, Toaster } from 'sonner';
import { useAuth } from '../context/AuthContext';
import Input from '../components/ui/Input';
import Logo from '../components/ui/Logo';

const VOLT = '#c6ff00';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async (data) => {
    try {
      await login(data.email, data.password);
      toast.success('Welcome back!');
      setTimeout(() => navigate('/home'), 800);
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#0a0a0a', color: '#fff' }}>
      <Toaster position="top-center" richColors theme="dark" />

      {/* LEFT PANEL */}
      <div
        style={{
          width: '50%',
          display: 'flex',
          flexDirection: 'column',
          padding: '48px 64px',
          position: 'relative',
          overflow: 'hidden',
        }}
        className="hidden lg:flex"
      >
        {/* Logo top-left */}
        <div style={{ marginBottom: 'auto' }}>
          <Logo />
        </div>

        {/* Main content */}
        <div style={{ marginBottom: 'auto', paddingTop: '80px' }}>
          {/* WELCOME BACK tag */}
          <p style={{
            fontFamily: 'DM Sans, sans-serif',
            fontWeight: 600,
            fontSize: '0.75rem',
            letterSpacing: '0.12em',
            color: VOLT,
            textTransform: 'uppercase',
            marginBottom: '20px',
          }}>
            WELCOME BACK
          </p>

          {/* Heading */}
          <h1 style={{
            fontFamily: 'Syne, sans-serif',
            fontWeight: 700,
            fontSize: '3.5rem',
            lineHeight: 1.1,
            marginBottom: '24px',
          }}>
            Shop the future.<br />
            <span style={{ color: VOLT }}>Today.</span>
          </h1>

          {/* Subtext */}
          <p style={{
            fontFamily: 'DM Sans, sans-serif',
            fontWeight: 400,
            fontSize: '1rem',
            color: 'rgba(255,255,255,0.45)',
            lineHeight: 1.6,
            maxWidth: '360px',
            marginBottom: '48px',
          }}>
            Thousands of products, lightning-fast delivery, and prices that make your wallet happy.
          </p>

          {/* Stats row */}
          <div style={{ display: 'flex', gap: '16px' }}>
            {[
              { val: '20K+', label: 'Products' },
              { val: '50K+', label: 'Users' },
              { val: '4.9★', label: 'Rating' },
            ].map(s => (
              <div
                key={s.label}
                style={{
                  flex: 1,
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '16px',
                  padding: '20px',
                  backgroundColor: 'rgba(255,255,255,0.02)',
                }}
              >
                <p style={{
                  fontFamily: 'Syne, sans-serif',
                  fontWeight: 700,
                  fontSize: '1.5rem',
                  color: VOLT,
                  marginBottom: '4px',
                }}>
                  {s.val}
                </p>
                <p style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: '0.8125rem',
                  color: 'rgba(255,255,255,0.4)',
                }}>
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 'auto' }} />

        {/* Bottom radial glow */}
        <div style={{
          position: 'absolute',
          bottom: '-100px',
          left: '-100px',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(198,255,0,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
      </div>

      {/* DIVIDER */}
      <div className="hidden lg:block" style={{ width: '1px', backgroundColor: 'rgba(255,255,255,0.07)' }} />

      {/* RIGHT PANEL */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '48px 32px',
        }}
      >
        {/* Card */}
        <div style={{
          width: '100%',
          maxWidth: '400px',
          backgroundColor: '#111111',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '20px',
          padding: '40px',
        }}>
          {/* Mobile logo */}
          <div className="lg:hidden" style={{ marginBottom: '32px' }}>
            <Logo />
          </div>

          <h2 style={{
            fontFamily: 'Syne, sans-serif',
            fontWeight: 700,
            fontSize: '1.75rem',
            marginBottom: '6px',
          }}>
            Sign in
          </h2>
          <p style={{
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '0.9rem',
            color: 'rgba(255,255,255,0.4)',
            marginBottom: '32px',
          }}>
            Enter your credentials to continue
          </p>

          <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <Input
              icon={Mail}
              type="email"
              id="login-email"
              placeholder="Email address"
              error={errors.email?.message}
              {...register('email', {
                required: 'Email is required',
                pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' },
              })}
            />

            <Input
              icon={Lock}
              type="password"
              id="login-password"
              placeholder="Password"
              error={errors.password?.message}
              {...register('password', { required: 'Password is required' })}
            />

            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                width: '100%',
                padding: '14px',
                backgroundColor: '#c6ff00',
                color: '#000',
                borderRadius: '12px',
                fontFamily: 'DM Sans, sans-serif',
                fontWeight: 700,
                fontSize: '0.9375rem',
                border: 'none',
                cursor: isSubmitting ? 'not-allowed' : 'pointer',
                opacity: isSubmitting ? 0.7 : 1,
                marginTop: '4px',
              }}
            >
              Sign in <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p style={{
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '0.875rem',
            color: 'rgba(255,255,255,0.4)',
            textAlign: 'center',
            marginTop: '24px',
          }}>
            Don't have an account?{' '}
            <Link
              to="/register"
              style={{ color: VOLT, fontWeight: 600, textDecoration: 'none' }}
            >
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
