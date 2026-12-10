
import type { PatientStatus } from "../types/patient.types";

interface PatientStatusBadgeProps {
    status: PatientStatus;
}

export function PatientStatusBadge({
    status,
}: PatientStatusBadgeProps) {
    const isActive = status === "Active";

    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${isActive
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-slate-100 text-slate-600"
                }`}
        >
            <span
                className={`h-1.5 w-1.5 rounded-full ${isActive ? "bg-emerald-500" : "bg-slate-400"
                    }`}
            />
            {status}
        </span>
    );
}
