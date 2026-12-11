import type {
  PatientFormValues,
  Gender,
  BloodType,
} from "../types/patient.types";

import type { PatientFormErrors } from "../hooks/usePatientForm";

// ============================================
// Props
// ============================================

interface PersonalInfoFormSectionProps {
  values: PatientFormValues;
  errors: PatientFormErrors;

  profilePhotoPreview: string | null;
  profilePhotoError: string;

  updateField: <K extends keyof PatientFormValues>(
    field: K,
    value: PatientFormValues[K],
  ) => void;

  onProfilePhotoChange: (file: File | null) => void;
}

// ============================================
// Constants
// ============================================

const genders: Gender[] = ["Male", "Female", "Other"];

const bloodTypes: BloodType[] = [
  "A+",
  "A-",
  "B+",
  "B-",
  "AB+",
  "AB-",
  "O+",
  "O-",
];

// ============================================
// Component
// ============================================

export function PersonalInfoFormSection({
  values,
  errors,
  profilePhotoPreview,
  profilePhotoError,
  updateField,
  onProfilePhotoChange,
}: PersonalInfoFormSectionProps) {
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
          Personal Information
        </h2>

        <span className="rounded-full bg-teal-50 px-3 py-1 text-[10px] font-bold tracking-wider text-teal-700">
          REQUIRED FIELDS *
        </span>
      </div>

      {/* ================================== */}
      {/* Profile Photo */}
      {/* ================================== */}

      <div className="mb-8 flex flex-wrap items-center gap-5">
        {/* Avatar Preview */}

        <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-slate-50">
          {profilePhotoPreview ? (
            <img
              src={profilePhotoPreview}
              alt="Patient profile preview"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-slate-400">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="h-9 w-9"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M5 21a7 7 0 0 1 14 0" />
              </svg>

              <span className="text-[10px]">No Photo</span>
            </div>
          )}
        </div>

        {/* Upload Information */}

        <div className="space-y-2">
          <label
            htmlFor="profile-photo"
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-teal-300 hover:bg-teal-50 hover:text-teal-700"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-4 w-4"
            >
              <path d="M12 16V4" />
              <path d="m7 9 5-5 5 5" />
              <path d="M20 16.5v3A1.5 1.5 0 0 1 18.5 21h-13A1.5 1.5 0 0 1 4 19.5v-3" />
            </svg>
            Upload Photo
          </label>

          <input
            id="profile-photo"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            onChange={(event) => {
              const file = event.currentTarget.files?.[0] ?? null;

              onProfilePhotoChange(file);

              // Allow selecting the same file again.
              event.currentTarget.value = "";
            }}
          />

          <p className="text-xs text-slate-500">JPG, PNG or WebP. Max 5MB.</p>

          {profilePhotoPreview && (
            <button
              type="button"
              onClick={() => onProfilePhotoChange(null)}
              className="text-xs font-medium text-red-500 hover:text-red-700"
            >
              Remove Photo
            </button>
          )}

          {profilePhotoError && (
            <p className="text-xs text-red-500">{profilePhotoError}</p>
          )}
        </div>
      </div>

      {/* ================================== */}
      {/* Form Fields */}
      {/* ================================== */}

      <div className="grid grid-cols-1 gap-x-6 gap-y-6 md:grid-cols-2">
        {/* First Name */}

        <div>
          <label
            htmlFor="firstName"
            className="mb-2 block text-xs font-medium text-slate-700"
          >
            First Name <span className="text-red-500">*</span>
          </label>

          <input
            id="firstName"
            type="text"
            value={values.firstName}
            onChange={(event) => updateField("firstName", event.target.value)}
            placeholder="Enter first name"
            className={`w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-500/20 ${
              errors.firstName ? "border-red-400" : "border-slate-200"
            }`}
          />

          {errors.firstName && (
            <p className="mt-1.5 text-xs text-red-500">{errors.firstName}</p>
          )}
        </div>

        {/* Last Name */}

        <div>
          <label
            htmlFor="lastName"
            className="mb-2 block text-xs font-medium text-slate-700"
          >
            Last Name <span className="text-red-500">*</span>
          </label>

          <input
            id="lastName"
            type="text"
            value={values.lastName}
            onChange={(event) => updateField("lastName", event.target.value)}
            placeholder="Enter last name"
            className={`w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-500/20 ${
              errors.lastName ? "border-red-400" : "border-slate-200"
            }`}
          />

          {errors.lastName && (
            <p className="mt-1.5 text-xs text-red-500">{errors.lastName}</p>
          )}
        </div>

        {/* Date of Birth */}

        <div>
          <label
            htmlFor="dateOfBirth"
            className="mb-2 block text-xs font-medium text-slate-700"
          >
            Date of Birth <span className="text-red-500">*</span>
          </label>

          <input
            id="dateOfBirth"
            type="date"
            value={values.dateOfBirth}
            onChange={(event) => updateField("dateOfBirth", event.target.value)}
            className={`w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition-all focus:border-teal-600 focus:ring-4 focus:ring-teal-500/20 ${
              errors.dateOfBirth ? "border-red-400" : "border-slate-200"
            }`}
          />

          {errors.dateOfBirth && (
            <p className="mt-1.5 text-xs text-red-500">{errors.dateOfBirth}</p>
          )}
        </div>

        {/* Gender */}

        <fieldset>
          <legend className="mb-2 block text-xs font-medium text-slate-700">
            Gender <span className="text-red-500">*</span>
          </legend>

          <div className="flex flex-wrap gap-2">
            {genders.map((gender) => (
              <label
                key={gender}
                className={`cursor-pointer rounded-lg border px-5 py-2.5 text-sm font-medium transition-colors ${
                  values.gender === gender
                    ? "border-teal-600 bg-teal-50 text-teal-700"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                <input
                  type="radio"
                  name="gender"
                  value={gender}
                  checked={values.gender === gender}
                  onChange={() => updateField("gender", gender)}
                  className="sr-only"
                />

                {gender}
              </label>
            ))}
          </div>

          {errors.gender && (
            <p className="mt-1.5 text-xs text-red-500">{errors.gender}</p>
          )}
        </fieldset>

        {/* National ID */}

        <div>
          <label
            htmlFor="nationalId"
            className="mb-2 block text-xs font-medium text-slate-700"
          >
            National ID
          </label>

          <input
            id="nationalId"
            type="text"
            value={values.nationalId}
            onChange={(event) => updateField("nationalId", event.target.value)}
            placeholder="Enter national ID"
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-500/20"
          />

          <p className="mt-1.5 text-xs text-slate-500">
            Government-issued ID or passport number.
          </p>
        </div>

        {/* Blood Type */}

        <div>
          <label
            htmlFor="bloodType"
            className="mb-2 block text-xs font-medium text-slate-700"
          >
            Blood Type
          </label>

          <select
            id="bloodType"
            value={values.bloodType}
            onChange={(event) =>
              updateField("bloodType", event.target.value as BloodType | "")
            }
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition-all focus:border-teal-600 focus:ring-4 focus:ring-teal-500/20"
          >
            <option value="">Select blood type</option>

            {bloodTypes.map((bloodType) => (
              <option key={bloodType} value={bloodType}>
                {bloodType}
              </option>
            ))}
          </select>
        </div>

        {/* Phone Number */}

        <div>
          <label
            htmlFor="phoneNumber"
            className="mb-2 block text-xs font-medium text-slate-700"
          >
            Phone Number <span className="text-red-500">*</span>
          </label>

          <input
            id="phoneNumber"
            type="tel"
            value={values.phoneNumber}
            onChange={(event) => updateField("phoneNumber", event.target.value)}
            placeholder="Enter phone number"
            className={`w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-500/20 ${
              errors.phoneNumber ? "border-red-400" : "border-slate-200"
            }`}
          />

          <p className="mt-1.5 text-xs text-slate-500">
            Used for appointment reminders and urgent clinic updates.
          </p>

          {errors.phoneNumber && (
            <p className="mt-1.5 text-xs text-red-500">{errors.phoneNumber}</p>
          )}
        </div>

        {/* Email */}

        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-xs font-medium text-slate-700"
          >
            Email
          </label>

          <input
            id="email"
            type="email"
            value={values.email}
            onChange={(event) => updateField("email", event.target.value)}
            placeholder="Enter email address"
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-500/20"
          />
        </div>

        {/* Notes */}

        <div className="md:col-span-2">
          <label
            htmlFor="notes"
            className="mb-2 block text-xs font-medium text-slate-700"
          >
            Notes
          </label>

          <textarea
            id="notes"
            rows={4}
            value={values.notes}
            onChange={(event) => updateField("notes", event.target.value)}
            placeholder="Add general administrative notes..."
            className="w-full resize-y rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-500/20"
          />
        </div>
      </div>
    </section>
  );
}
