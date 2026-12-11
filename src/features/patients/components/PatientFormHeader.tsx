import type { PatientFormMode } from "../hooks/usePatientForm";

interface PatientFormHeaderProps {
  mode: PatientFormMode;
  onBack: () => void;
  onCancel: () => void;
}

export function PatientFormHeader({
  mode,
  onBack,
  onCancel,
}: PatientFormHeaderProps) {
  const isEditMode = mode === "edit";

  return (
    <header className="mb-8">
      {/* Back Navigation */}
      <button
        type="button"
        onClick={onBack}
        className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-teal-700"
      >
        <span aria-hidden="true">←</span>
        Back to Patients
      </button>

      {/* Header Content */}
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        {/* Title and Description */}
        <div className="space-y-3">
          {/* Mode Badge */}
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-[10px] font-bold tracking-wider ${
              isEditMode
                ? "bg-blue-50 text-blue-700"
                : "bg-emerald-50 text-emerald-700"
            }`}
          >
            {isEditMode ? "EDIT MODE" : "CREATE MODE"}
          </span>

          {/* Page Title */}
          <h1
            className="text-4xl font-medium tracking-tight text-slate-900"
            style={{ fontFamily: "'Newsreader', serif" }}
          >
            {isEditMode ? "Edit Patient" : "Add New Patient"}
          </h1>

          {/* Subtitle */}
          <p className="max-w-2xl text-sm leading-6 text-slate-500">
            Register a new patient record. Address and emergency contact details
            are optional.
          </p>
        </div>

        {/* Header Actions */}
        <div className="flex items-center gap-3">
          {/* Cancel Button */}
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50"
          >
            Cancel
          </button>

          {/* Save Button */}
          <button
            type="submit"
            className="rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 focus:outline-none focus:ring-4 focus:ring-teal-500/20"
          >
            Save Patient
          </button>
        </div>
      </div>
    </header>
  );
}
