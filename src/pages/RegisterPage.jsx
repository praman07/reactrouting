import React from 'react';
import { useForm } from 'react-hook-form';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { toast, Toaster } from 'sonner';
import { useAuth } from '../context/AuthContext';
import Input from '../components/ui/Input';
import Logo from '../components/ui/Logo';

const VOLT = '#c6ff00';

const PasswordStrength = ({ password }) => {
  if (!password) return null;
  let score = 0;
  if (password.length >= 6) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9!@#$%^&*]/.test(password)) score++;

  const colors = ['#ef4444', '#eab308', '#c6ff00'];
  const labels = ['Weak', 'Fair', 'Strong'];

  return (
    <div>
      <div style={{ display: 'flex', gap: '6px', marginBottom: '6px' }}>
        {[0, 1, 2].map(i => (
          <div
            key={i}
            style={{
              flex: 1,
              height: '3px',
              borderRadius: '99px',
              backgroundColor: i < score ? colors[score - 1] : 'rgba(255,255,255,0.1)',
              transition: 'background-color 0.3s ease',
            }}
          />
        ))}
      </div>
      {score > 0 && (
        <p style={{
          fontFamily: 'DM Sans, sans-serif',
          fontSize: '0.75rem',
          color: colors[score - 1],
          fontWeight: 500,
        }}>
          {labels[score - 1]}
        </p>
      )}
    </div>
  );
};

const RegisterPage = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting }, watch } = useForm();
  const password = watch('password', '');

  const onSubmit = async (data) => {
    try {
      const { confirmPassword, ...userData } = data;
      await signup(userData);
      toast.success('Account created! Welcome to SkyMart 🎉');
      setTimeout(() => navigate('/home'), 800);
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#0a0a0a',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '32px 16px',
    }}>
      <Toaster position="top-center" richColors theme="dark" />

      {/* Background glow */}
      <div style={{
        position: 'fixed',
        top: '-200px',
        right: '-200px',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(198,255,0,0.04) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Card */}
      <div style={{
        width: '100%',
        maxWidth: '460px',
        backgroundColor: '#111111',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '24px',
        padding: '40px',
        position: 'relative',
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
          <Logo />
        </div>

        {/* Heading */}
        <h2 style={{
          fontFamily: 'Syne, sans-serif',
          fontWeight: 700,
          fontSize: '1.75rem',
          textAlign: 'center',
          marginBottom: '6px',
        }}>
          Create account
        </h2>
        <p style={{
          fontFamily: 'DM Sans, sans-serif',
          fontSize: '0.9rem',
          color: 'rgba(255,255,255,0.4)',
          textAlign: 'center',
          marginBottom: '32px',
        }}>
          Join the future of digital commerce
        </p>

        <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <Input
            icon={User}
            id="register-name"
            placeholder="Full name"
            error={errors.fullName?.message}
            {...register('fullName', { required: 'Full name is required' })}
          />

          <Input
            icon={Mail}
            type="email"
            id="register-email"
            placeholder="Email address"
            error={errors.email?.message}
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' },
            })}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <Input
              icon={Lock}
              type="password"
              id="register-password"
              placeholder="Password (min 6 chars)"
              error={errors.password?.message}
              {...register('password', {
                required: 'Password is required',
                minLength: { value: 6, message: 'Minimum 6 characters' },
              })}
            />
            <PasswordStrength password={password} />
          </div>

          <Input
            icon={Lock}
            type="password"
            id="register-confirm"
            placeholder="Confirm password"
            error={errors.confirmPassword?.message}
            {...register('confirmPassword', {
              required: 'Please confirm your password',
              validate: v => v === password || 'Passwords do not match',
            })}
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
            Create account <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p style={{
          fontFamily: 'DM Sans, sans-serif',
          fontSize: '0.875rem',
          color: 'rgba(255,255,255,0.4)',
          textAlign: 'center',
          marginTop: '24px',
        }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: VOLT, fontWeight: 600, textDecoration: 'none' }}>
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
