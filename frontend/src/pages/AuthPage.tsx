import { useState, type FormEvent, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useAuth } from '../context/AuthContext';

type AuthMode = 'login' | 'register';

const TAB_BASE = 'flex-1 py-2 rounded-md font-label-md text-label-md transition-colors';
const TAB_ACTIVE = 'bg-surface-container-lowest text-primary shadow-sm';
const TAB_INACTIVE = 'text-on-surface-variant';

export function AuthPage() {
  const [searchParams] = useSearchParams();
  const initialMode = searchParams.get('mode') === 'register' ? 'register' : 'login';
  const [mode, setMode] = useState<AuthMode>(initialMode);
  useDocumentTitle(mode === 'login' ? 'SkillExchange - Sign In' : 'SkillExchange - Sign Up');

  const { login, register, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);

    if (mode === 'register') {
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
      if (password.length < 6) {
        setError('Password must be at least 6 characters.');
        return;
      }
    }

    setIsSubmitting(true);
    try {
      if (mode === 'login') {
        await login({ email, password });
      } else {
        await register({ username, email, password });
      }
      navigate('/dashboard');
    } catch (err: any) {
      setError(err?.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-bright px-margin-mobile py-12">
      <div className="w-full max-w-md bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm p-8">
        <Link to="/" className="block text-center font-headline-sm font-bold text-primary mb-6">
          SkillExchange
        </Link>

        <div className="flex bg-surface-container rounded-lg p-1 mb-6">
          <button
            type="button"
            onClick={() => { setMode('login'); setError(null); }}
            className={`${TAB_BASE} ${mode === 'login' ? TAB_ACTIVE : TAB_INACTIVE}`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => { setMode('register'); setError(null); }}
            className={`${TAB_BASE} ${mode === 'register' ? TAB_ACTIVE : TAB_INACTIVE}`}
          >
            Sign Up
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-error-container/30 border border-error rounded-lg text-error text-body-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <label className="block">
              <span className="block font-label-sm text-label-sm text-on-surface-variant mb-1">Username</span>
              <input
                type="text"
                placeholder="johndoe"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full px-4 py-2 bg-surface rounded-lg border border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-body-sm font-body-sm transition-all"
              />
            </label>
          )}

          <label className="block">
            <span className="block font-label-sm text-label-sm text-on-surface-variant mb-1">Email</span>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-2 bg-surface rounded-lg border border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-body-sm font-body-sm transition-all"
            />
          </label>

          <label className="block">
            <span className="block font-label-sm text-label-sm text-on-surface-variant mb-1">Password</span>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-2 bg-surface rounded-lg border border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-body-sm font-body-sm transition-all"
            />
          </label>

          {mode === 'register' && (
            <label className="block">
              <span className="block font-label-sm text-label-sm text-on-surface-variant mb-1">Confirm password</span>
              <input
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="w-full px-4 py-2 bg-surface rounded-lg border border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-body-sm font-body-sm transition-all"
              />
            </label>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-[44px] bg-primary text-on-primary rounded-lg font-label-md text-label-md hover:bg-surface-tint transition-colors disabled:opacity-50"
          >
            {isSubmitting
              ? 'Loading...'
              : mode === 'login'
              ? 'Sign In'
              : 'Create Account'}
          </button>
        </form>

        <p className="text-center font-body-sm text-body-sm text-on-surface-variant mt-6">
          {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
          <button
            type="button"
            onClick={() => {
              setMode(mode === 'login' ? 'register' : 'login');
              setError(null);
            }}
            className="text-primary font-medium hover:underline"
          >
            {mode === 'login' ? 'Sign up' : 'Sign in'}
          </button>
        </p>
      </div>
    </div>
  );
}