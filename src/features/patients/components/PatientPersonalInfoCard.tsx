import type { Patient } from "../types/patient.types";
const Field = ({ label, value }: { label: string; value?: string }) => (
  <div>
    <p className="text-xs font-medium text-slate-500">{label}</p>
    <p className="mt-1 text-sm font-medium text-slate-800">{value || "—"}</p>
  </div>
);
export function PatientPersonalInfoCard({ patient }: { patient: Patient }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-serif text-xl font-medium text-slate-900">
          Personal &amp; Contact Information
        </h2>
        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold tracking-wider text-emerald-700">
          ✓ VERIFIED
        </span>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
        <Field
          label="Full Name"
          value={`${patient.firstName} ${patient.lastName}`}
        />
        <Field label="Date of Birth" value={patient.dateOfBirth} />
        <Field label="Gender" value={patient.gender} />
        <Field label="National ID" value={patient.nationalId} />
        <Field label="Blood Type" value={patient.bloodType} />
        <Field label="Phone Number" value={patient.phoneNumber} />
        <Field label="Email" value={patient.email} />
      </div>
      <div className="mt-6 rounded-lg border border-indigo-100 bg-[#f0f3ff] p-4">
        <p className="text-xs font-semibold text-slate-600">Notes</p>
        <p className="mt-1.5 text-sm leading-6 text-slate-700">
          {patient.notes}
        </p>
      </div>
    </section>
  );
}
