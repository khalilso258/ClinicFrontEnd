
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
import { PatientFormPage } from "../features/patients/pages/PatientFormPage";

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
        <Route path="/patients/new" element={<PatientFormPage />} />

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

      <button
        type="button"
        onClick={() => {
          sessionStorage.removeItem("accessToken");
          navigate("/login");
        }}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-red-200 hover:bg-red-50 hover:text-red-700 focus:outline-none focus:ring-4 focus:ring-teal-500/20"
        aria-label="Log out"
      >
        <span aria-hidden="true">↪</span>
        Logout
      </button>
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
