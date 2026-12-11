
import type { Patient } from "../types/patient.types";
import { PatientStatusBadge } from "./PatientStatusBadge";

interface PatientTableProps {
    patients: Patient[];
    onPatientClick: (patientId: string) => void;
}

function getInitials(patient: Patient) {
    return `${patient.firstName[0]}${patient.lastName[0]}`.toUpperCase();
}

export function PatientTable({
    patients,
    onPatientClick,
}: PatientTableProps) {
    return (
        <div className="overflow-x-auto rounded-xl border border-slate-200/80 bg-white">
            <table className="w-full text-left">
                <thead className="border-b border-slate-200 bg-slate-50/70">
                    <tr>
                        {[
                            "MRN",
                            "PATIENT NAME",
                            "PHONE",
                            "EMAIL",
                            "REGISTRATION DATE",
                            "STATUS",
                        ].map((heading) => (
                            <th
                                key={heading}
                                className="whitespace-nowrap px-5 py-4 text-[11px] font-semibold tracking-wider text-slate-500"
                            >
                                {heading}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                    {patients.map((patient) => (
                        <tr
                            key={patient.id}
                            onClick={() => onPatientClick(patient.id)}
                            className="cursor-pointer transition-colors hover:bg-teal-50/40"
                        >
                            <td className="whitespace-nowrap px-5 py-4 text-sm font-medium text-teal-700">
                                {patient.mrn}
                            </td>

                            <td className="whitespace-nowrap px-5 py-4">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-50 text-xs font-semibold text-teal-700">
                                        {getInitials(patient)}
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold text-slate-800">
                                            {patient.firstName} {patient.lastName}
                                        </p>
                                        <p className="text-xs text-slate-500">
                                            {patient.gender}
                                        </p>
                                    </div>
                                </div>
                            </td>

                            <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600">
                                {patient.phoneNumber}
                            </td>

                            <td className="px-5 py-4 text-sm text-slate-600">
                                {patient.email || "—"}
                            </td>

                            <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600">
                                {new Date(patient.registrationDate).toLocaleDateString(
                                    "en-US",
                                    {
                                        month: "short",
                                        day: "numeric",
                                        year: "numeric",
                                    }
                                )}
                            </td>

                            <td className="whitespace-nowrap px-5 py-4">
                                <PatientStatusBadge status={patient.status} />
                            </td>
                        </tr>
                    ))}

                    {patients.length === 0 && (
                        <tr>
                            <td
                                colSpan={6}
                                className="px-5 py-16 text-center text-sm text-slate-500"
                            >
                                No patients found.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
