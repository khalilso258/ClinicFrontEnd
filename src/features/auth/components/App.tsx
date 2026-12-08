// src/features/auth/components/App.tsx
import { useState } from 'react';
import { AnnouncementBar } from './AnnouncementBar';
import { HeaderNav } from './HeaderNav';
import { HeroSection } from './HeroSection';
import { FooterBar } from './FooterBar';
import { RegistrationModal } from './RegistrationModal';
import { AuthPage } from './AuthPage';

type MainView = 'landing' | 'auth';

export function App() {
  const [view, setView] = useState<MainView>('landing');
  const [modalOpen, setModalOpen] = useState(false);

  const handleOpenModal = () => {
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  const handleSignIn = () => {
    setView('auth');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#5a6e60]">
      {view === 'landing' && (
        <>
          <AnnouncementBar />
          <HeaderNav onSignUp={handleOpenModal} onSignIn={handleSignIn} />
          <HeroSection onRegister={handleOpenModal} />
          <FooterBar />
        </>
      )}

      {view === 'auth' && (
        <main className="flex-1 flex items-center justify-center px-4">
          <AuthPage
            onBackToLanding={() => setView('landing')}
            onOpenModal={handleOpenModal}
          />
        </main>
      )}

      {modalOpen && (
        <RegistrationModal
          isOpen={modalOpen}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}
