import { useNavigate } from "react-router-dom";

import type { Patient } from "../types/patient.types";

import { usePatientForm, type PatientFormMode } from "../hooks/usePatientForm";

import { PatientFormHeader } from "../components/PatientFormHeader";
import { PersonalInfoFormSection } from "../components/PersonalInfoFormSection";
import { AddressAndEmergencyFormSection } from "../components/AddressAndEmergencyFormSection";
import { PatientFormFooterBar } from "../components/PatientFormFooterBar";
import { createPatient } from "../api/createPatient";

// ============================================
// Props
// ============================================

interface PatientFormPageProps {
  mode?: PatientFormMode;
  patient?: Patient;

  // Parent component manages the mock patients.
  onSave?: (patient: Patient) => void | Promise<void>;
}

// ============================================
// Component
// ============================================

export function PatientFormPage({
  mode = "create",
  patient,
  onSave,
}: PatientFormPageProps) {
  const navigate = useNavigate();

  // ------------------------------------------
  // Navigation
  // ------------------------------------------

  const handleBack = () => {
    navigate("/patients");
  };

  const handleCancel = () => {
    navigate("/patients");
  };

  // ------------------------------------------
  // Save Patient
  // ------------------------------------------

  const handlePatientSave = (savedPatient: Patient) => {
    if (onSave) return onSave(savedPatient);
    if (mode !== "create") return;
    const genderValues = { Male: 1, Female: 2, Other: 3 } as const;
    const bloodTypeValues = { "A+": 1, "A-": 2, "B+": 3, "B-": 4, "AB+": 5, "AB-": 6, "O+": 7, "O-": 8 } as const;
    const address = savedPatient.address;
    return createPatient({
      personalInformation: {
        firstName: savedPatient.firstName,
        lastName: savedPatient.lastName,
        dateOfBirth: savedPatient.dateOfBirth,
        gender: genderValues[savedPatient.gender],
        phoneNumber: savedPatient.phoneNumber,
        ...(savedPatient.email && { email: savedPatient.email }),
        ...(savedPatient.nationalId && { nationalId: savedPatient.nationalId }),
        ...(savedPatient.bloodType && { bloodType: bloodTypeValues[savedPatient.bloodType] }),
        ...(savedPatient.notes && { notes: savedPatient.notes }),
      },
      ...(address && { address: { country: address.country, city: address.city, district: address.district ?? "", street: address.street, details: address.additionalDetails ?? "" } }),
      ...(address?.emergencyContact && { emergencyContact: { name: address.emergencyContact.fullName, relationship: address.emergencyContact.relationship, phoneNumber: address.emergencyContact.phoneNumber, alternatePhoneNumber: address.emergencyContact.alternatePhoneNumber ?? "" } }),
    }).then((created) => navigate(`/patients/${created.id}`));
  };

  // ------------------------------------------
  // Patient Form Hook
  // ------------------------------------------

  const {
    values,
    errors,

    profilePhotoPreview,
    profilePhotoError,

    formError,
    isSaving,

    updateField,
    updateAddressField,
    updateEmergencyContactField,

    handleProfilePhotoChange,
    handleSubmit,
  } = usePatientForm({
    mode,
    patient,
    onSave: handlePatientSave,
  });

  // ------------------------------------------
  // Edit Mode - Patient Not Found
  // ------------------------------------------

  if (mode === "edit" && !patient) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f9f9ff] px-4">
        <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-8 text-center">
          <h2
            className="mb-3 text-2xl font-medium text-slate-900"
            style={{ fontFamily: "'Newsreader', serif" }}
          >
            Patient Not Found
          </h2>

          <p className="mb-6 text-sm text-slate-500">
            The patient you are looking for does not exist or may have been
            removed.
          </p>

          <button
            type="button"
            onClick={handleBack}
            className="rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
          >
            Back to Patients
          </button>
        </div>
      </div>
    );
  }

  // ------------------------------------------
  // Page UI
  // ------------------------------------------

  return (
    <div className="min-h-screen bg-[#f9f9ff]">
      <main className="mx-auto w-full max-w-6xl px-4 py-8 pb-32 sm:px-6 lg:px-8">
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          {/* ================================== */}
          {/* Page Header */}
          {/* ================================== */}

          <PatientFormHeader
            mode={mode}
            onBack={handleBack}
            onCancel={handleCancel}
          />

          {/* ================================== */}
          {/* Global Form Error */}
          {/* ================================== */}

          {formError && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
            >
              {formError}
            </div>
          )}

          {/* ================================== */}
          {/* Personal Information */}
          {/* ================================== */}

          <PersonalInfoFormSection
            values={values}
            errors={errors}
            profilePhotoPreview={profilePhotoPreview}
            profilePhotoError={profilePhotoError}
            updateField={updateField}
            onProfilePhotoChange={handleProfilePhotoChange}
          />

          {/* ================================== */}
          {/* Address & Emergency Contact */}
          {/* ================================== */}

          <AddressAndEmergencyFormSection
            address={values.address}
            updateAddressField={updateAddressField}
            updateEmergencyContactField={updateEmergencyContactField}
          />

          {/* ================================== */}
          {/* Sticky Footer */}
          {/* ================================== */}

          <PatientFormFooterBar onCancel={handleCancel} isSaving={isSaving} />
        </form>
      </main>
    </div>
  );
}
