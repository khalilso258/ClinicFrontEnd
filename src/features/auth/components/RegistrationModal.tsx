// src/features/auth/components/RegistrationModal.tsx
import { useState, useEffect, useRef } from 'react';
import { registerAdmin } from '../api/registerAdmin';
import type { RegisterAdminRequest } from '../types/registerAdminRequest';

interface RegistrationModalProps {
  isOpen: boolean;
  prefilledEmail?: string;
  onClose: () => void;
  onSuccess?: (payload: RegisterAdminRequest) => void;
}

export function RegistrationModal({
  isOpen,
  prefilledEmail = '',
  onClose,
  onSuccess,
}: RegistrationModalProps) {
  const [formData, setFormData] = useState<RegisterAdminRequest>({
    firstName: '',
    lastName: '',
    email: prefilledEmail,
    password: '',
    phoneNumber: '',
    clinicName: '',
    clinicAddress: '',
    clinicPhoneNumber: '',
    timeZoneId: 'UTC',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const firstNameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => {
        firstNameRef.current?.focus();
      }, 150);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleInputChange = (field: keyof RegisterAdminRequest) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (field === 'email' && !error) setError(null);
  };

  const handleTogglePassword = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await registerAdmin(formData);
      setLoading(false);
      onSuccess?.(formData);
    } catch (err) {
      setLoading(false);
      setError('Something went wrong. Please try again later.');
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    }
  };

  if (!isOpen) return null;

  const timeZones = [
    { value: 'UTC', label: 'UTC / GMT (Coordinated Universal Time)' },
    { value: 'Europe/London', label: 'Europe/London (GMT / BST)' },
    { value: 'Europe/Paris', label: 'Europe/Paris (CET / CEST)' },
    { value: 'America/New_York', label: 'America/New_York (EST / EDT)' },
    { value: 'America/Chicago', label: 'America/Chicago (CST / CDT)' },
    { value: 'America/Los_Angeles', label: 'America/Los_Angeles (PST / PDT)' },
    { value: 'Asia/Dubai', label: 'Asia/Dubai (GST)' },
    { value: 'Asia/Singapore', label: 'Asia/Singapore (SGT)' },
    { value: 'Asia/Tokyo', label: 'Asia/Tokyo (JST)' },
    { value: 'Australia/Sydney', label: 'Australia/Sydney (AEST / AEDT)' },
  ];

  const escapeHtml = (s: string): string =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md opacity-100 pointer-events-auto transition-opacity duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      onClick={handleBackdropClick}
      onKeyDown={handleKeyDown}
    >
      <div
        className="bg-white text-slate-900 rounded-3xl shadow-2xl max-w-2xl w-full max-h-[92vh] overflow-y-auto p-6 sm:p-8 transform scale-100 transition-transform duration-200 border border-slate-100"
      >
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-emerald-600 flex items-center justify-center text-white font-bold text-sm shadow-sm">
              +
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              Cliniq<span className="text-emerald-600">OS</span>
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition focus:outline-none focus:ring-2 focus:ring-slate-400"
          >
            ✕
          </button>
        </div>

        <div className="pt-6 pb-4">
          <h2 id="modalTitle" className="font-serif text-3xl font-normal text-slate-900 tracking-tight">
            Create Clinic Admin Account
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            Set up your primary clinic profile and lead administrator credentials.
          </p>
        </div>

        {error && (
          <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 p-3.5">
            <div className="flex">
              <div className="flex-shrink-0">
                <span className="w-6 h-6 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center text-xs font-bold">
                  !
                </span>
              </div>
              <div className="ml-3">
                <p className="text-sm text-rose-800">{escapeHtml(error)}</p>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6 pt-2">
          {/* SECTION 1: ADMINISTRATOR PROFILE */}
          <div>
            <div className="flex items-center justify-between pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                1. Administrator Profile
              </span>
              <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
                Lead Medical Officer / Practice Mgr
              </span>
            </div>

            <div className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="FirstName" className="block text-xs font-semibold text-slate-700 mb-1">
                    First Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="FirstName"
                    ref={firstNameRef}
                    type="text"
                    name="FirstName"
                    maxLength={100}
                    required
                    placeholder="e.g. Dr. Eleanor"
                    value={formData.firstName}
                    onChange={handleInputChange('firstName')}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
                  />
                </div>
                <div>
                  <label htmlFor="LastName" className="block text-xs font-semibold text-slate-700 mb-1">
                    Last Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="LastName"
                    type="text"
                    name="LastName"
                    maxLength={100}
                    required
                    placeholder="e.g. Vance"
                    value={formData.lastName}
                    onChange={handleInputChange('lastName')}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="Email" className="block text-xs font-semibold text-slate-700 mb-1">
                  Admin Work Email <span className="text-rose-500">*</span>
                </label>
                <input
                  id="Email"
                  type="email"
                  name="Email"
                  maxLength={256}
                  required
                  placeholder="name@gmail.com"
                  value={formData.email}
                  onChange={handleInputChange('email')}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label htmlFor="Password" className="text-xs font-semibold text-slate-700">
                    Admin Master Password <span className="text-rose-500">*</span>
                  </label>
                  <span className="text-[11px] text-slate-400">Min 8 characters</span>
                </div>
                <div className="relative">
                  <input
                    id="Password"
                    type={isPasswordVisible ? 'text' : 'password'}
                    name="Password"
                    minLength={8}
                    maxLength={128}
                    required
                    placeholder="••••••••••••"
                    value={formData.password}
                    onChange={handleInputChange('password')}
                    className="w-full pl-3.5 pr-10 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
                  />
                  <button
                    type="button"
                    onClick={handleTogglePassword}
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 focus:outline-none text-xs"
                  >
                    {isPasswordVisible ? '🔒' : '👁'}
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="PhoneNumber" className="block text-xs font-semibold text-slate-700 mb-1">
                  Admin Mobile / Direct Phone <span className="text-rose-500">*</span>
                </label>
                <input
                  id="PhoneNumber"
                  type="tel"
                  name="PhoneNumber"
                  required
                  placeholder="+1 555 234 5678"
                  value={formData.phoneNumber}
                  onChange={handleInputChange('phoneNumber')}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
                />
              </div>
            </div>
          </div>

          {/* SECTION 2: PRACTICE & CLINIC ENTITY */}
          <div className="pt-2 border-t border-slate-100">
            <div className="flex items-center justify-between pb-3 pt-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                2. Practice & Clinic Entity
              </span>
              <span className="text-[11px] text-slate-500 font-medium">
                Secure Clinic Record
              </span>
            </div>

            <div className="space-y-3.5">
              <div>
                <label htmlFor="ClinicName" className="block text-xs font-semibold text-slate-700 mb-1">
                  Clinic Legal Name <span className="text-rose-500">*</span>
                </label>
                <input
                  id="ClinicName"
                  type="text"
                  name="ClinicName"
                  maxLength={200}
                  required
                  placeholder="e.g. Metro Care Family Health Clinic"
                  value={formData.clinicName}
                  onChange={handleInputChange('clinicName')}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
                />
              </div>

              <div>
                <label htmlFor="ClinicAddress" className="block text-xs font-semibold text-slate-700 mb-1">
                  Clinic Primary Address <span className="text-rose-500">*</span>
                </label>
                <input
                  id="ClinicAddress"
                  type="text"
                  name="ClinicAddress"
                  maxLength={500}
                  required
                  placeholder="Street address, city, postal code, country"
                  value={formData.clinicAddress}
                  onChange={handleInputChange('clinicAddress')}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="ClinicPhoneNumber" className="block text-xs font-semibold text-slate-700 mb-1">
                    Clinic Office Phone <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="ClinicPhoneNumber"
                    type="tel"
                    name="ClinicPhoneNumber"
                    required
                    placeholder="+1 555 987 6543"
                    value={formData.clinicPhoneNumber}
                    onChange={handleInputChange('clinicPhoneNumber')}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
                  />
                </div>

                <div>
                  <label htmlFor="TimeZoneId" className="block text-xs font-semibold text-slate-700 mb-1">
                    Practice Time Zone <span className="text-rose-500">*</span>
                  </label>
                  <select
                    id="TimeZoneId"
                    name="TimeZoneId"
                    required
                    value={formData.timeZoneId}
                    onChange={handleInputChange('timeZoneId')}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
                  >
                    {timeZones.map((tz) => (
                      <option key={tz.value} value={tz.value}>
                        {tz.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Enterprise Support Banner */}
          <div className="bg-slate-50 border border-slate-100 rounded-xl p-3.5 flex items-center justify-between text-xs text-slate-600">
            <span>Need multi-location or enterprise support?</span>
            <a href="#" className="font-semibold text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
              Contact Sales →
            </a>
          </div>

          {/* Submit CTA */}
          <button
            type="submit"
            className={`w-full font-bold py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 text-sm shadow-lg shadow-emerald-500/20 transition active:scale-[0.99] ${
              loading ? 'opacity-70 cursor-not-allowed' : 'bg-[#00d084] hover:bg-[#00bd7e] text-slate-950'
            }`}
          >
            <span>Complete Clinic Registration</span>
            <span>→</span>
          </button>

          <p className="text-[11px] text-center text-slate-400">
            By registering, you agree to our{' '}
            <a href="#" className="underline hover:text-slate-600">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="#" className="underline hover:text-slate-600">
              Data Processing Agreement
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
