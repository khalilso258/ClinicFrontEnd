// src/features/auth/components/HeroSection.tsx

import { useState } from 'react';

interface HeroSectionProps {
  onRegister: (email?: string) => void;
}

export function HeroSection({ onRegister }: HeroSectionProps) {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onRegister(email.trim());
  };

  return (
    <main className="max-w-3xl mx-auto w-full px-6 py-16 flex-1 flex flex-col items-center justify-center text-center space-y-7">
      <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-white leading-[1.08]">
        The <span className="italic text-brand-emerald font-normal">easiest</span> way <br />
        to run your clinic
      </h1>

      <p className="text-lg text-white/80 max-w-xl font-normal leading-relaxed">
        Automated clinical intake, rapid EHR documentation, and friction-free insurance claims designed for modern practices.
      </p>

      <div className="w-full max-w-xl pt-2">
        <form onSubmit={handleSubmit} className="bg-white rounded-full p-1.5 pl-5 flex items-center shadow-xl border border-white/30 focus-within:ring-2 focus-within:ring-brand-emerald transition">
          <input
            id="heroEmailInput"
            type="email"
            placeholder="Enter your clinic email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full text-slate-800 placeholder-slate-400 bg-transparent text-sm focus:outline-none font-medium"
          />
          <button type="submit" className="bg-brand-emerald hover:bg-brand-emeraldHover text-slate-950 font-semibold text-sm px-6 py-3.5 rounded-full flex items-center gap-2 shrink-0 transition shadow-md">
            <span>Get started for free</span>
            <span>→</span>
          </button>
        </form>

        <div className="flex items-center justify-center gap-3 mt-4 text-xs text-white/75">
          <span>Or sign up with</span>
          <button type="button" className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition font-bold text-[11px] text-white">
            G
          </button>
          <button type="button" className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition text-xs text-white">
            
          </button>
        </div>
      </div>
    </main>
  );
}
