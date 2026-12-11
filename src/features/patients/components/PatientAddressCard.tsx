import type { PatientAddress } from "../types/patient.types";
const Field = ({ label, value }: { label: string; value?: string }) => (
  <div>
    <p className="text-xs font-medium text-slate-500">{label}</p>
    <p className="mt-1 text-sm font-medium text-slate-800">{value || "—"}</p>
  </div>
);
export function PatientAddressCard({ address }: { address: PatientAddress }) {
  const contact = address.emergencyContact;
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-serif text-xl font-medium text-slate-900">
          Address &amp; Emergency Contact
        </h2>
        <button className="text-xs font-semibold text-teal-700 hover:text-teal-800">
          Edit Address &amp; Emergency Contact
        </button>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
        <Field label="Country" value={address.country} />
        <Field label="City" value={address.city} />
        <Field label="District" value={address.district} />
        <Field label="Street" value={address.street} />
        <Field
          label="Additional Address Details"
          value={address.additionalDetails || "—"}
        />
      </div>
      <div className="mt-6 rounded-lg border border-indigo-100 bg-[#f0f3ff] p-4">
        <h3 className="text-sm font-semibold text-slate-800">
          Emergency Contact
        </h3>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Contact Name" value={contact?.fullName} />
          <Field label="Relationship" value={contact?.relationship} />
          <Field label="Phone Number" value={contact?.phoneNumber} />
          <Field
            label="Alternate Phone Number"
            value={contact?.alternatePhoneNumber || "—"}
          />
        </div>
      </div>
    </section>
  );
}
