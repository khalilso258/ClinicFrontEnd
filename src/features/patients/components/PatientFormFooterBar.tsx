interface PatientFormFooterBarProps {
  onCancel: () => void;
  isSaving?: boolean;
}

export function PatientFormFooterBar({ onCancel, isSaving = false }: PatientFormFooterBarProps) {
  return (
    <footer className="sticky bottom-0 z-20 mt-8 border-t border-slate-200 bg-[#f9f9ff]/95 px-4 py-4 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-col-reverse items-center justify-between gap-4 sm:flex-row">
        {/* Required Fields Hint */}

        <p className="text-xs text-slate-500">
          Fields marked with{" "}
          <span className="font-semibold text-red-500">*</span> are required.
        </p>

        {/* Action Buttons */}

        <div className="flex w-full items-center gap-3 sm:w-auto">
          {/* Cancel */}

          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-lg border border-slate-200 bg-white px-6 py-2.5 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50 sm:flex-none"
          >
            Cancel
          </button>

          {/* Save */}

          <button
            type="submit"
            disabled={isSaving}
            className="flex-1 rounded-lg bg-teal-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 focus:outline-none focus:ring-4 focus:ring-teal-500/20 sm:flex-none"
          >
            {isSaving ? "Saving…" : "Save Patient"}
          </button>
        </div>
      </div>
    </footer>
  );
}
