
import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";

import { LandingPage } from "../features/auth/pages/LandingPage";
import { RegistrationModal } from "../features/auth/components/RegistrationModal";
import { AuthPage } from "../features/auth/pages/AuthPage";
import { LoginHeader } from "../features/auth/components/LoginHeader";

import { PatientsListPage } from "../features/patients/pages/PatientsListPage";
import { PatientProfilePage } from "../features/patients/pages/PatientProfilePage";

function AppContent() {
  const navigate = useNavigate();

  const [modalOpen, setModalOpen] = useState(false);
  const [modalPrefillEmail, setModalPrefillEmail] = useState("");

  const handleOpenModal = (email?: string) => {
    if (email) setModalPrefillEmail(email);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setModalPrefillEmail("");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#5a6e60]">

      <Routes>
        {/* Landing Page */}
        <Route
          path="/"
          element={
            <LandingPage
              onSignIn={() => navigate("/login")}
              onSignUp={handleOpenModal}
            />
          }
        />

        {/* Login Page */}
        <Route
          path="/login"
          element={
            <>
              <LoginHeader onSignUp={handleOpenModal} />

              <main className="flex-1 flex items-center justify-center px-4 py-8">
                <AuthPage
                  onBackToLanding={() => navigate("/")}
                  onOpenModal={handleOpenModal}
                  onNavigateToPatients={(clinicId) =>
                    navigate(clinicId ? `/patients?clinicId=${encodeURIComponent(clinicId)}` : "/patients")
                  }
                />
              </main>
            </>
          }
        />

        {/* Patients */}
        <Route
          path="/patients"
          element={<PatientsListPage />}
        />

        <Route path="/patients/:patientId" element={<PatientProfilePage />} />

        {/* Unknown Routes */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>

      {/* Registration Modal */}
      {modalOpen && (
        <RegistrationModal
          isOpen={modalOpen}
          prefilledEmail={modalPrefillEmail}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
