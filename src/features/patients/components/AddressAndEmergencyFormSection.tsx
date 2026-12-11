import type {
  PatientAddressFormValues,
  EmergencyContactFormValues,
} from "../types/patient.types";

// ============================================
// Types
// ============================================

type AddressField = Exclude<keyof PatientAddressFormValues, "emergencyContact">;

interface AddressAndEmergencyFormSectionProps {
  address: PatientAddressFormValues;

  updateAddressField: <K extends AddressField>(
    field: K,
    value: PatientAddressFormValues[K],
  ) => void;

  updateEmergencyContactField: <K extends keyof EmergencyContactFormValues>(
    field: K,
    value: EmergencyContactFormValues[K],
  ) => void;
}

// ============================================
// Reusable Text Field
// ============================================

interface TextFieldProps {
  id: string;
  label: string;
  value: string;
  placeholder?: string;
  type?: "text" | "tel";
  onChange: (value: string) => void;
}

function TextField({
  id,
  label,
  value,
  placeholder,
  type = "text",
  onChange,
}: TextFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-xs font-medium text-slate-700"
      >
        {label}
      </label>

      <input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-500/20"
      />
    </div>
  );
}

// ============================================
// Main Component
// ============================================

export function AddressAndEmergencyFormSection({
  address,
  updateAddressField,
  updateEmergencyContactField,
}: AddressAndEmergencyFormSectionProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6">
      {/* ================================== */}
      {/* Section Header */}
      {/* ================================== */}

      <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
        <h2
          className="text-2xl font-medium text-slate-900"
          style={{ fontFamily: "'Newsreader', serif" }}
        >
          Address & Emergency Contact
        </h2>

        <span className="rounded-full bg-emerald-50/80 px-3 py-1 text-[10px] font-bold tracking-wider text-emerald-700">
          OPTIONAL — CAN BE ADDED OR UPDATED LATER
        </span>
      </div>

      {/* ================================== */}
      {/* Address Section */}
      {/* ================================== */}

      <div className="space-y-5">
        <h3 className="text-sm font-semibold text-slate-800">
          Address Information
        </h3>

        <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
          {/* Country */}

          <TextField
            id="country"
            label="Country"
            value={address.country}
            placeholder="Enter country"
            onChange={(value) => updateAddressField("country", value)}
          />

          {/* City */}

          <TextField
            id="city"
            label="City"
            value={address.city}
            placeholder="Enter city"
            onChange={(value) => updateAddressField("city", value)}
          />

          {/* District */}

          <TextField
            id="district"
            label="District"
            value={address.district}
            placeholder="Enter district"
            onChange={(value) => updateAddressField("district", value)}
          />

          {/* Street */}

          <TextField
            id="street"
            label="Street"
            value={address.street}
            placeholder="Enter street address"
            onChange={(value) => updateAddressField("street", value)}
          />

          {/* Additional Address Details */}

          <div className="md:col-span-2">
            <label
              htmlFor="additionalDetails"
              className="mb-2 block text-xs font-medium text-slate-700"
            >
              Additional Address Details
            </label>

            <textarea
              id="additionalDetails"
              rows={3}
              value={address.additionalDetails}
              onChange={(event) =>
                updateAddressField("additionalDetails", event.target.value)
              }
              placeholder="Building number, apartment, floor, landmarks..."
              className="w-full resize-y rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-500/20"
            />
          </div>
        </div>
      </div>

      {/* ================================== */}
      {/* Emergency Contact Section */}
      {/* ================================== */}

      <div className="mt-8 border-t border-slate-100 pt-7">
        <div className="mb-5 space-y-1">
          <h3
            className="text-xl font-medium text-slate-900"
            style={{ fontFamily: "'Newsreader', serif" }}
          >
            Emergency Contact
          </h3>

          <p className="text-xs text-slate-500">
            Optional contact information for emergencies.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
          {/* Contact Name */}

          <TextField
            id="emergencyContactName"
            label="Contact Name"
            value={address.emergencyContact.fullName}
            placeholder="Enter contact name"
            onChange={(value) => updateEmergencyContactField("fullName", value)}
          />

          {/* Relationship */}

          <TextField
            id="emergencyRelationship"
            label="Relationship"
            value={address.emergencyContact.relationship}
            placeholder="e.g. Parent, Spouse, Sibling"
            onChange={(value) =>
              updateEmergencyContactField("relationship", value)
            }
          />

          {/* Phone Number */}

          <TextField
            id="emergencyPhone"
            label="Phone Number"
            type="tel"
            value={address.emergencyContact.phoneNumber}
            placeholder="Enter phone number"
            onChange={(value) =>
              updateEmergencyContactField("phoneNumber", value)
            }
          />

          {/* Alternate Phone Number */}

          <TextField
            id="emergencyAlternatePhone"
            label="Alternate Phone Number"
            type="tel"
            value={address.emergencyContact.alternatePhoneNumber}
            placeholder="Enter alternate phone number"
            onChange={(value) =>
              updateEmergencyContactField("alternatePhoneNumber", value)
            }
          />
        </div>
      </div>
    </section>
  );
}
