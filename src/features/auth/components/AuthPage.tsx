// src/features/auth/components/AuthPage.tsx
import { useState } from 'react';
import type { LoginResponse } from '../types/loginResponse';
import { LoginView } from './LoginView';
import { ClinicSelectionView } from './ClinicSelectionView';
import { NoClinicsView } from './NoClinicsView';

type View = 'login' | 'clinic' | 'noclinics';

interface AuthPageProps {
  onBackToLanding: () => void;
  onOpenModal: () => void;
}

export function AuthPage({ onBackToLanding, onOpenModal }: AuthPageProps) {
  const [view, setView] = useState<View>('login');
  const [clinics, setClinics] = useState<LoginResponse['availableClinics']>(null);

  const handleLoginSuccess = (response: LoginResponse) => {
    setClinics(response.availableClinics);
    if (response.availableClinics && response.availableClinics.length > 1) {
      setView('clinic');
    } else if (response.availableClinics && response.availableClinics.length === 1) {
      setView('clinic');
    } else {
      setView('noclinics');
    }
  };

  const handleSelectClinic = (clinicId: string) => {
    window.location.href = `/dashboard?clinicId=${encodeURIComponent(clinicId)}`;
  };

  const handleBackToLogin = () => {
    setView('login');
    setClinics(null);
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full border border-slate-100">
      <div className="p-8 sm:p-10 flex items-center justify-between mb-6">
        <button
          type="button"
          onClick={onBackToLanding}
          className="flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 transition"
        >
          ← Back
        </button>
      </div>
      {view === 'login' && (
        <LoginView
          onLoginSuccess={handleLoginSuccess}
          onCreateAccount={() => {
            onBackToLanding();
            onOpenModal();
          }}
        />
      )}
      {view === 'clinic' && clinics && (
        <ClinicSelectionView
          clinics={clinics}
          onSelectClinic={handleSelectClinic}
          onBackToLogin={handleBackToLogin}
        />
      )}
      {view === 'noclinics' && (
        <NoClinicsView onBackToLogin={handleBackToLogin} />
      )}
    </div>
  );
}
