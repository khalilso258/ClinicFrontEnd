// src/features/auth/components/ClinicSelectionView.tsx
import { useState } from 'react';
import type { ClinicInfo } from '../types/loginResponse';

interface ClinicSelectionViewProps {
  clinics: ClinicInfo[];
  onSelectClinic: (clinicId: string) => void;
  onBackToLogin: () => void;
}

export function ClinicSelectionView({
  clinics,
  onSelectClinic,
  onBackToLogin,
}: ClinicSelectionViewProps) {
  const [selectedClinicId, setSelectedClinicId] = useState<string | null>(null);

  const getRoleBadge = (memberId: string): string => {
    const roles = ['Admin', 'Doctor', 'Receptionist', 'Practice Manager', 'Nurse'];
    return roles[memberId.length % roles.length];
  };

  const getClinicAddress = (clinicId: string): string => {
    const addresses = [
      '123 Health Plaza, Chicago, IL 60611',
      '456 Medical Center Dr, New York, NY 10001',
      '789 Wellness Blvd, Los Angeles, CA 90015',
      '321 Care Avenue, Austin, TX 78701',
      '654 Clinic Rd, Seattle, WA 98101',
    ];
    return addresses[clinicId.length % addresses.length];
  };

  const escapeHtml = (s: string): string =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const handleSelectClinic = (clinicId: string) => {
    setSelectedClinicId(clinicId);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-normal text-slate-900 tracking-tight">
          Select your clinic
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Choose which CliniqOS workspace you'd like to enter
        </p>
      </div>

      <div className="space-y-3">
        {clinics.map((clinic) => {
          const monogram = clinic.clinicName
            .split(' ')
            .map((w) => w[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
          const isSelected = selectedClinicId === clinic.clinicId;
          const roleBadge = getRoleBadge(clinic.clinicMemberId);

          return (
            <div
              key={clinic.clinicId}
              onClick={() => handleSelectClinic(clinic.clinicId)}
              className={`
                group relative flex items-center gap-4 px-4 py-3.5 rounded-2xl border transition-all duration-200 cursor-pointer
                ${
                  isSelected
                    ? 'border-emerald-400 bg-emerald-50'
                    : 'border-slate-200 hover:bg-slate-50'
                }
              `}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSelectClinic(clinic.clinicId);
              }}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 ${
                isSelected ? 'bg-emerald-100 text-emerald-700' : 'bg-emerald-50 text-emerald-700 group-hover:bg-emerald-100 transition-colors'
              }`}>
                {monogram}
              </div>
              <div className="flex-1 min-w-0">
                <div className={`text-sm font-semibold truncate transition-colors ${
                  isSelected ? 'text-emerald-700' : 'text-slate-900'
                }`}>
                  {escapeHtml(clinic.clinicName)}
                </div>
                <div className="text-[11px] text-slate-500 truncate">
                  {escapeHtml(getClinicAddress(clinic.clinicId))}
                </div>
              </div>
              <div className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-medium whitespace-nowrap">
                {roleBadge}
              </div>
              <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors">
                <span
                  className={`w-2.5 h-2.5 rounded-full bg-emerald-600 transition-opacity ${
                    isSelected ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </div>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => selectedClinicId && onSelectClinic(selectedClinicId)}
        disabled={!selectedClinicId}
        className={`w-full font-bold py-3 px-6 rounded-2xl transition shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 ${
          selectedClinicId
            ? 'bg-brand-emerald hover:bg-brand-emeraldHover text-slate-950'
            : 'bg-brand-emerald/50 text-slate-950 cursor-not-allowed'
        }`}
      >
        Continue →
      </button>

      <button
        type="button"
        onClick={onBackToLogin}
        className="w-full py-3 text-center text-sm font-medium text-slate-500 hover:text-slate-800 transition"
      >
        ← Back to Login
      </button>
    </div>
  );
}
