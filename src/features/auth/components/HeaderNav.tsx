// src/features/auth/components/HeaderNav.tsx

interface HeaderNavProps {
  onSignUp: (email?: string) => void;
  onSignIn: () => void;
  signUpEmail?: string;
}

export function HeaderNav({ onSignUp, onSignIn, signUpEmail }: HeaderNavProps) {
  return (
    <header className="max-w-7xl mx-auto w-full px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-md">
          <svg className="w-5 h-5 text-[#5a6e60]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </div>
        <span className="text-2xl font-bold tracking-tight text-white">
          Cliniq<span className="text-brand-emerald">OS</span>
        </span>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center gap-2 text-xs text-white/80 mr-2">
          <span className="w-5 h-5 rounded-full bg-rose-500 text-white font-bold flex items-center justify-center text-[10px]">
            C
          </span>
          <div className="flex text-amber-300 text-xs">★★★★★</div>
          <span className="font-medium text-white/90">4,900+ 5-star clinic reviews</span>
        </div>
        <button type="button" onClick={onSignIn} className="bg-white/15 hover:bg-white/25 border border-white/20 transition px-5 py-2 rounded-full text-sm font-medium text-white shadow-sm backdrop-blur-sm">
          Sign In
        </button>
        <button type="button" onClick={() => onSignUp(signUpEmail)} className="bg-brand-emerald hover:bg-brand-emeraldHover transition px-5 py-2 rounded-full text-sm font-semibold text-slate-950 shadow-sm">
          Sign Up
        </button>
      </div>
    </header>
  );
}
