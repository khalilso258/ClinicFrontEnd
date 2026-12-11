// src/features/auth/components/LandingPage.tsx
import { useState, type FormEvent } from 'react';
import { AnnouncementBar } from '../components/AnnouncementBar';
import { HeaderNav } from '../components/HeaderNav';
import { FooterBar } from '../components/FooterBar';

interface LandingPageProps {
  onSignIn: () => void;
  onSignUp: (email?: string) => void;
}

const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-brand-emerald flex-shrink-0">
    <polyline points="20 6 9 17 4 12" />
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
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-white">
    <path d="M18.71 19.51c-.65.81-1.53 1.43-2.73 1.87-2.27.79-6.02.94-7.97-.69C6.07 19.96 3.78 18.25 3.03 16.34c-.23-.59-.32-1.29-.31-2.21.03-3.26 1.89-6.2 4.88-7.66.33-.17.67-.29 1.02-.36.04-.03 2.43-1.56 4.38-1.56 1.97 0 4.32 1.53 4.36 1.56.35.07.69.19 1.02.36 2.99 1.46 4.85 4.4 4.88 7.66.01.92-.08 1.62-.31 2.22-.74 1.91-3.03 3.62-5.69 4.32zM11.83 6.48c-1.13 0-2.1.45-2.83 1.15a5.37 5.37 0 0 0-.52 2.21 11.26 11.26 0 0 1 1.51-4.24 7.58 7.58 0 0 1 1.84-.52c1.13 0 2.1.45 2.83 1.15.8.77.93 2.07.37 3.21-.22.47-.5.9-.84 1.29-.4.48-1.24.68-2.09.33-1.88-.75-3.03-2.78-3.03-4.41 0-2.08 1.62-3.63 3.55-3.63 1.2 0 2.27.54 2.87 1.25a3.9 3.9 0 0 1 .52 2.03c0 1.17-.4 2.2-1.07 2.84-.4.38-1.09.62-1.95.42-.85-.2-1.42-1.02-1.42-1.86 0-.78.52-1.26 1.2-1.44.74-.19 1.6-.31 2.46-.31 2.72 0 4.38 2.23 4.38 4.24 0 1.88-.78 3.3-2.37 4.29-.95.59-2.24.88-3.57.46-.53-.18-.96-.5-1.23-.94-.22-.38-.29-.89-.21-1.37.08-.45.32-.84.73-1.15.86-.67 1.32-1.73 1.32-2.85 0-2.76-2.24-3.92-4.43-3.92z" />
  </svg>
);

export function LandingPage({ onSignIn, onSignUp }: LandingPageProps) {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSignUp(email.trim());
  };

  const handleHeaderSignUp = () => {
    onSignUp(email.trim());
  };

  const valueProps = [
    'All-in-one clinic operations: scheduling, records, billing',
    'Automated patient intake & digital consent forms',
    'Real-time insurance eligibility & claims processing',
    'Multi-clinic management from a single dashboard',
    'Secure messaging & telehealth built-in',
    'Global compliance: HIPAA, GDPR, PIPEDA ready',
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#5a6e60] text-white">
      <AnnouncementBar />
      <HeaderNav onSignUp={handleHeaderSignUp} onSignIn={onSignIn} signUpEmail={email} />

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12 sm:py-20">
        <div className="max-w-4xl w-full text-center space-y-10">
          {/* Headline */}
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-normal tracking-tight leading-[1.08]">
            The <span className="italic text-brand-emerald font-normal">easiest</span> way <br />
            to run your clinic
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto font-normal leading-relaxed">
            Automated clinical intake, rapid EHR documentation, and friction-free insurance claims designed for modern practices worldwide.
          </p>

          {/* Value Props - Bulleted List with Checkmarks */}
          <div className="max-w-xl mx-auto text-left space-y-4">
            {valueProps.map((prop, index) => (
              <div key={index} className="flex items-start gap-3 text-white/90 text-base sm:text-lg leading-relaxed">
                <CheckIcon />
                <span className="font-normal">{prop}</span>
              </div>
            ))}
          </div>

          {/* Primary Sign-Up Action */}
          <div className="w-full max-w-xl mx-auto pt-4">
            <form onSubmit={handleSubmit} className="bg-white rounded-full p-1.5 pl-5 flex items-center shadow-xl border border-white/30 focus-within:ring-2 focus-within:ring-brand-emerald transition">
              <input
                id="heroEmailInput"
                type="email"
                placeholder="Enter your clinic email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full text-slate-800 placeholder-slate-400 bg-transparent text-base sm:text-lg focus:outline-none font-medium"
                autoComplete="email"
              />
              <button
                type="submit"
                className="bg-brand-emerald hover:bg-brand-emeraldHover text-slate-950 font-semibold text-base sm:text-lg px-8 py-4 rounded-full flex items-center gap-2 shrink-0 transition shadow-md"
              >
                <span>Get started for free</span>
                <span>→</span>
              </button>
            </form>

            {/* Or continue with Google/Apple */}
            <div className="flex items-center justify-center gap-3 mt-6 text-xs text-white/75">
              <span className="hidden sm:inline">Or sign up with</span>
              <button
                type="button"
                className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition font-bold text-[11px] text-white"
                onClick={() => onSignUp()}
              >
                <GoogleIcon />
              </button>
              <button
                type="button"
                className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition text-xs text-white"
                onClick={() => onSignUp()}
              >
                <AppleIcon />
              </button>
            </div>
          </div>
        </div>
      </main>

      <FooterBar />
    </div>
  );
}
