import { useParams } from "react-router-dom";
import { usePatientProfile } from "../hooks/usePatientProfile";
import { ConfirmDialog } from "../components/ConfirmDialog";
import { PatientAddressCard } from "../components/PatientAddressCard";
import { PatientDocumentsSection } from "../components/PatientDocumentsSection";
import { PatientPersonalInfoCard } from "../components/PatientPersonalInfoCard";
import { PatientProfileHeader } from "../components/PatientProfileHeader";

export function PatientProfilePage() {
  const { patientId } = useParams<{ patientId: string }>();
  const profile = usePatientProfile(patientId);
  if (profile.loading)
    return (
      <main className="min-h-screen bg-[#f9f9ff] p-8">
        <div className="mx-auto max-w-7xl rounded-xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
          Loading patient details…
        </div>
      </main>
    );
  if (profile.error)
    return (
      <main className="min-h-screen bg-[#f9f9ff] p-8">
        <div className="mx-auto max-w-3xl rounded-xl border border-red-200 bg-white p-8">
          <h1 className="font-serif text-2xl text-slate-900">
            Unable to load patient
          </h1>
          <p className="mt-2 text-sm text-slate-600">{profile.error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-5 rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white"
          >
            Try again
          </button>
        </div>
      </main>
    );
  return (
    <main className="min-h-screen bg-[#f9f9ff] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-7">
        <PatientProfileHeader
          patient={profile.patient}
          onRequestStatusChange={() => profile.setPendingStatus(true)}
        />
        <nav
          className="flex gap-7 border-b border-slate-200"
          aria-label="Patient sections"
        >
          <button
            onClick={() => profile.setActiveTab("overview")}
            className={`relative px-1 pb-3 text-sm font-semibold ${profile.activeTab === "overview" ? "text-teal-700 after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:bg-teal-700" : "text-slate-500"}`}
          >
            Overview
          </button>
          <button
            onClick={() => profile.setActiveTab("documents")}
            className={`relative px-1 pb-3 text-sm font-semibold ${profile.activeTab === "documents" ? "text-teal-700 after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:bg-teal-700" : "text-slate-500"}`}
          >
            Documents ({profile.documents.length})
          </button>
          <button
            disabled
            className="cursor-not-allowed px-1 pb-3 text-sm text-slate-400"
          >
            Appointments{" "}
            <span className="ml-1 text-[9px] font-semibold tracking-wider">
              COMING SOON
            </span>
          </button>
          <button
            disabled
            className="hidden cursor-not-allowed px-1 pb-3 text-sm text-slate-400 sm:block"
          >
            Clinical Notes{" "}
            <span className="ml-1 text-[9px] font-semibold tracking-wider">
              COMING SOON
            </span>
          </button>
        </nav>
        <div className="grid items-start gap-5 lg:grid-cols-2">
          <PatientPersonalInfoCard patient={profile.patient} />
          <PatientAddressCard address={profile.patient.address!} />
        </div>
        <PatientDocumentsSection
          documents={profile.documents}
          onUpload={profile.uploadDocument}
          onDelete={profile.setPendingDelete}
          onView={profile.viewDocument}
          onDownload={profile.downloadDocument}
          uploading={profile.uploading}
          error={profile.documentsError}
        />
      </div>
      <ConfirmDialog
        open={profile.pendingStatus}
        title={`${profile.patient.status === "Active" ? "Deactivate" : "Activate"} patient?`}
        message={`${profile.patient.status === "Active" ? "This will mark" : "This will reactivate"} ${profile.patient.firstName} ${profile.patient.lastName}'s patient record.`}
        confirmLabel={
          profile.patient.status === "Active"
            ? "Deactivate Patient"
            : "Activate Patient"
        }
        destructive={profile.patient.status === "Active"}
        onConfirm={profile.toggleStatus}
        onCancel={() => profile.setPendingStatus(false)}
      />
      <ConfirmDialog
        open={!!profile.pendingDelete}
        title="Delete document?"
        message={`Are you sure you want to delete ${profile.pendingDelete?.fileName}? This action cannot be undone.`}
        confirmLabel="Delete Document"
        destructive
        onConfirm={profile.deleteDocument}
        onCancel={() => profile.setPendingDelete(null)}
      />
    </main>
  );
}
