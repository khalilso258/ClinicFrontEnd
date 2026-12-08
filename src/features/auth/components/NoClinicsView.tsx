// src/features/auth/components/NoClinicsView.tsx

interface NoClinicsViewProps {
  onBackToLogin: () => void;
}

export function NoClinicsView({ onBackToLogin }: NoClinicsViewProps) {
  return (
    <div className="text-center space-y-4 pt-4">
      <div className="w-12 h-12 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 text-2xl mx-auto mb-2">
        🏥
      </div>
      <h2 className="font-serif text-xl font-normal text-slate-900 tracking-tight">
        No active clinic access
      </h2>
      <p className="text-slate-500 text-sm leading-relaxed">
        You don't currently have access to any CliniqOS clinics. Please contact your practice administrator to be added.
      </p>
      <button
        type="button"
        onClick={onBackToLogin}
        className="w-full py-3 text-center text-sm font-medium text-slate-500 hover:text-slate-800 transition"
      >
        ← Back to Login
      </button>
    </div>
  );
}
