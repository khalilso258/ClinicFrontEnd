// src/features/auth/components/LoginView.tsx
import { useState, FormEvent } from 'react';
import { login } from '../api/login';
import type { LoginResponse } from '../types/loginResponse';

interface LoginViewProps {
  onLoginSuccess: (response: LoginResponse) => void;
  onCreateAccount?: () => void;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const EyeOpenIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400 hover:text-slate-600">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeClosedIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400 hover:text-slate-600">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
);

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
  </svg>
);

const AppleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-slate-900">
    <path d="M18.71 19.51c-.65.81-1.53 1.43-2.73 1.87-2.27.79-6.02.94-7.97-.69C6.07 19.96 3.78 18.25 3.03 16.34c-.23-.59-.32-1.29-.31-2.21.03-3.26 1.89-6.2 4.88-7.66.33-.17.67-.29 1.02-.36.04-.03 2.43-1.56 4.38-1.56 1.97 0 4.32 1.53 4.36 1.56.35.07.69.19 1.02.36 2.99 1.46 4.85 4.4 4.88 7.66.01.92-.08 1.62-.31 2.22-.74 1.91-3.03 3.62-5.69 4.32zM11.83 6.48c-1.13 0-2.1.45-2.83 1.15a5.37 5.37 0 0 0-.52 2.21 11.26 11.26 0 0 1 1.51-4.24 7.58 7.58 0 0 1 1.84-.52c1.13 0 2.1.45 2.83 1.15.8.77.93 2.07.37 3.21-.22.47-.5.9-.84 1.29-.4.48-1.24.68-2.09.33-1.88-.75-3.03-2.78-3.03-4.41 0-2.08 1.62-3.63 3.55-3.63 1.2 0 2.27.54 2.87 1.25a3.9 3.9 0 0 1 .52 2.03c0 1.17-.4 2.2-1.07 2.84-.4.38-1.09.62-1.95.42-.85-.2-1.42-1.02-1.42-1.86 0-.78.52-1.26 1.2-1.44.74-.19 1.6-.31 2.46-.31 2.72 0 4.38 2.23 4.38 4.24 0 1.88-.78 3.3-2.37 4.29-.95.59-2.24.88-3.57.46-.53-.18-.96-.5-1.23-.94-.22-.38-.29-.89-.21-1.37.08-.45.32-.84.73-1.15.86-.67 1.32-1.73 1.32-2.85 0-2.76-2.24-3.92-4.43-3.92z" />
  </svg>
);

export function LoginView({ onLoginSuccess, onCreateAccount }: LoginViewProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [keepSignedIn, setKeepSignedIn] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const validateEmail = (value: string): string | null => {
    if (!value.trim()) return 'Work email is required';
    if (!EMAIL_REGEX.test(value.trim())) return 'Enter a valid email address';
    return null;
  };

  const validatePassword = (value: string): string | null => {
    if (!value) return 'Password is required';
    if (value.length < 8) return 'Password must be at least 8 characters';
    return null;
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    setEmailError(validateEmail(value));
    if (error) setError(null);
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    setPasswordError(validatePassword(value));
    if (error) setError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const emailErr = validateEmail(email);
    const passwordErr = validatePassword(password);
    setEmailError(emailErr);
    setPasswordError(passwordErr);
    if (emailErr || passwordErr) return;

    setError(null);
    setLoading(true);

    try {
      const response: LoginResponse = await login({
        email: email.trim(),
        password,
      });
      setLoading(false);
      onLoginSuccess(response);
    } catch (err) {
      setLoading(false);
      if (err instanceof Error) {
        setError(err.message || 'Invalid email or password. Please try again.');
      } else {
        setError('Invalid email or password. Please try again.');
      }
    }
  };

  const handleTogglePassword = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-normal text-slate-900 tracking-tight">
          Welcome back
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Sign in to your CliniqOS practice workspace
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-3.5">
          <div className="flex">
            <div className="flex-shrink-0">
              <span className="w-6 h-6 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center text-xs font-bold">
                !
              </span>
            </div>
            <div className="ml-3">
              <p className="text-sm text-rose-800">{error}</p>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="loginEmail" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Work Email <span className="text-rose-500">*</span>
          </label>
          <input
            id="loginEmail"
            type="email"
            required
            placeholder="name@clinic.org"
            value={email}
            onChange={(e) => handleEmailChange(e.target.value)}
            className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 transition disabled:opacity-50 ${
              emailError ? 'border-rose-300 focus:ring-rose-500' : 'border-slate-200 focus:ring-emerald-500'
            }`}
            disabled={loading}
            aria-invalid={emailError ? 'true' : 'false'}
            aria-describedby={emailError ? 'email-error' : undefined}
          />
          {emailError && (
            <p id="email-error" className="mt-1.5 text-xs text-rose-600" role="alert">{emailError}</p>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="loginPassword" className="block text-xs font-semibold text-slate-700">
              Password <span className="text-rose-500">*</span>
            </label>
            <a href="#" className="text-[11px] text-[#0d9488] hover:text-[#0b7a70] font-medium">
              Forgot password?
            </a>
          </div>
          <div className="relative">
            <input
              id="loginPassword"
              type={isPasswordVisible ? 'text' : 'password'}
              required
              minLength={8}
              placeholder="••••••••••••"
              value={password}
              onChange={(e) => handlePasswordChange(e.target.value)}
              className={`w-full pl-3.5 pr-10 py-2.5 rounded-xl border text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 transition disabled:opacity-50 ${
                passwordError ? 'border-rose-300 focus:ring-rose-500' : 'border-slate-200 focus:ring-emerald-500'
              }`}
              disabled={loading}
              aria-invalid={passwordError ? 'true' : 'false'}
              aria-describedby={passwordError ? 'password-error' : undefined}
            />
            <button
              type="button"
              onClick={handleTogglePassword}
              className="absolute right-3 top-1/2 -translate-y-1/2 focus:outline-none disabled:opacity-50"
              disabled={loading}
              aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
            >
              {isPasswordVisible ? <EyeClosedIcon /> : <EyeOpenIcon />}
            </button>
          </div>
          {passwordError && (
            <p id="password-error" className="mt-1.5 text-xs text-rose-600" role="alert">{passwordError}</p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <input
            id="keepSignedIn"
            type="checkbox"
            checked={keepSignedIn}
            onChange={() => setKeepSignedIn(!keepSignedIn)}
            className="w-4 h-4 rounded border-slate-300 text-[#00d68f] focus:ring-[#00d68f]"
            disabled={loading}
          />
          <label htmlFor="keepSignedIn" className="text-xs text-slate-600">
            Keep me signed in
          </label>
        </div>

        <button
          type="submit"
          className="w-full bg-[#00d68f] hover:bg-[#00bd7e] text-slate-950 font-bold py-3 px-6 rounded-2xl transition shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={loading}
        >
          {loading ? 'Signing in...' : 'Sign in →'}
          {loading && (
            <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
          )}
        </button>
      </form>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-slate-200" />
        </div>
        <div className="relative flex justify-center text-xs">
          <span className="bg-white px-2 text-slate-400">or continue with</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-sm font-medium shadow-sm hover:bg-slate-50 transition disabled:opacity-50"
          disabled={loading}
        >
          <GoogleIcon />
          <span>Google</span>
        </button>
        <button
          type="button"
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-sm font-medium shadow-sm hover:bg-slate-50 transition disabled:opacity-50"
          disabled={loading}
        >
          <AppleIcon />
          <span>Apple</span>
        </button>
      </div>

      <p className="text-center text-xs text-slate-500">
        New to CliniqOS?{' '}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            onCreateAccount?.();
          }}
          className="text-[#0d9488] hover:text-[#0b7a70] font-semibold underline"
        >
          Create a clinic account →
        </a>
      </p>
    </div>
  );
}
