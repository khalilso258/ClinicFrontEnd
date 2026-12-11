// src/features/auth/components/LoginHeader.tsx

interface LoginHeaderProps {
  onSignUp: () => void;
}

export function LoginHeader({ onSignUp }: LoginHeaderProps) {
  return (
    <header className="w-full px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-9 h-9 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
        </div>
        <span className="font-serif text-xl font-medium tracking-tight text-white">
          CliniqOS
        </span>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm text-white/70 hidden sm:block">Don't have a clinic account?</span>
        <button type="button" onClick={onSignUp} className="bg-white text-[#1f2821] text-sm font-semibold px-4 py-2 rounded-full shadow-md hover:shadow-lg hover:bg-white/90 transition">
          Sign Up
        </button>
      </div>
    </header>
  );
}