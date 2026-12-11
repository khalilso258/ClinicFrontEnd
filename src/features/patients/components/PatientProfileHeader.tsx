import { useNavigate } from "react-router-dom";
import type { Patient } from "../types/patient.types";
interface Props {
  patient: Patient;
  onRequestStatusChange: () => void;
}
const ageOf = (date: string) => {
  const born = new Date(`${date}T00:00:00`);
  const now = new Date();
  return (
    now.getFullYear() -
    born.getFullYear() -
    (now < new Date(now.getFullYear(), born.getMonth(), born.getDate()) ? 1 : 0)
  );
};
export function PatientProfileHeader({
  patient,
  onRequestStatusChange,
}: Props) {
  const navigate = useNavigate();
  return (
    <header className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => navigate("/patients")}
          className="text-sm font-medium text-slate-600 hover:text-teal-700"
        >
          ← Back to Patients
        </button>
        <span className="text-xs text-slate-500">
          Last updated{" "}
          {new Date().toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </span>
      </div>
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-start">
        <div className="flex gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-teal-50 font-serif text-xl text-teal-800">
            {`${patient.firstName.charAt(0)}${patient.lastName.charAt(0)}`.toUpperCase()}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-serif text-3xl font-medium tracking-tight text-slate-900">
                {patient.firstName} {patient.lastName}
              </h1>
              <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600">
                {patient.mrn}
              </span>
              <span
                className={`rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wider ${patient.status === "Active" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}
              >
                {patient.status.toUpperCase()}
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">
              <span>
                <b className="font-medium text-slate-700">Gender</b>{" "}
                {patient.gender}
              </span>
              <span>
                <b className="font-medium text-slate-700">Age / DOB</b>{" "}
                {ageOf(patient.dateOfBirth)} yrs · May 14, 1986
              </span>
              <span>
                <b className="font-medium text-slate-700">Blood Type</b>{" "}
                {patient.bloodType}
              </span>
              <span>
                <b className="font-medium text-slate-700">Registered</b>{" "}
                {new Date(
                  `${patient.registrationDate}T00:00:00`,
                ).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
            Edit Profile
          </button>
          <button
            onClick={onRequestStatusChange}
            className={`rounded-lg border px-4 py-2.5 text-sm font-semibold ${patient.status === "Active" ? "border-red-200 text-red-600 hover:bg-red-50" : "border-teal-200 text-teal-700 hover:bg-teal-50"}`}
          >
            {patient.status === "Active"
              ? "Deactivate Patient"
              : "Activate Patient"}
          </button>
        </div>
      </div>
    </header>
  );
}
