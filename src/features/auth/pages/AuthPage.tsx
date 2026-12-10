// src/features/auth/components/AuthPage.tsx
import { useState } from 'react';
import type { LoginResponse } from '../types/loginResponse';
import { LoginView } from '../components/LoginView';
import { ClinicSelectionView } from '../components/ClinicSelectionView';
import { NoClinicsView } from '../components/NoClinicsView';

type View = 'login' | 'clinic' | 'noclinics';

interface AuthPageProps {
  onBackToLanding: () => void;
  onOpenModal: () => void;
  onNavigateToPatients: (clinicId?: string) => void;
}

export function AuthPage({ onBackToLanding, onOpenModal, onNavigateToPatients }: AuthPageProps) {
  const [view, setView] = useState<View>('login');
  const [clinics, setClinics] = useState<LoginResponse['availableClinics']>(null);

  const handleLoginSuccess = (response: LoginResponse) => {
    const availableClinics = response.availableClinics;
    setClinics(availableClinics);
    if (availableClinics && availableClinics.length > 1) {
      setView('clinic');
    } else if (availableClinics?.length === 1) {
      onNavigateToPatients(availableClinics[0].clinicId);
    } else {
      onNavigateToPatients();
    }
  };

  const handleSelectClinic = (clinicId: string) => {
    onNavigateToPatients(clinicId);
  };

  const handleBackToLogin = () => {
    setView('login');
    setClinics(null);
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md mx-auto p-8 sm:p-10">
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
      {view === 'noclinics' && <NoClinicsView onBackToLogin={handleBackToLogin} />}
    </div>
  );
}
