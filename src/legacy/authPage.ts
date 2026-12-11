// src/features/auth/components/authPage.ts
import { login } from '../api/login';
import type { LoginResponse, ClinicInfo } from '../types/loginResponse';

export function initAuthPage(): void {
  const card = document.getElementById('authCard') as HTMLElement | null;
  const loginView = document.getElementById('loginView') as HTMLElement | null;
  const clinicView = document.getElementById('clinicSelectionView') as HTMLElement | null;
  const noClinicsView = document.getElementById('noClinicsView') as HTMLElement | null;

  const loginForm = document.getElementById('loginForm') as HTMLFormElement | null;
  const emailInput = document.getElementById('loginEmail') as HTMLInputElement | null;
  const passwordInput = document.getElementById('loginPassword') as HTMLInputElement | null;
  const togglePasswordBtn = document.getElementById('toggleLoginPassword') as HTMLButtonElement | null;
  const signInBtn = document.getElementById('signInBtn') as HTMLButtonElement | null;
  const signInBtnText = document.getElementById('signInBtnText') as HTMLElement | null;
  const signInBtnSpinner = document.getElementById('signInBtnSpinner') as HTMLElement | null;
  const errorBanner = document.getElementById('loginErrorBanner') as HTMLElement | null;
  const errorMessage = document.getElementById('loginErrorMessage') as HTMLElement | null;

  const clinicList = document.getElementById('clinicList') as HTMLElement | null;
  const continueBtn = document.getElementById('continueBtn') as HTMLButtonElement | null;
  const backToLoginBtn = document.getElementById('backToLoginBtn') as HTMLButtonElement | null;

  if (!card || !loginView || !clinicView || !noClinicsView || !loginForm || !emailInput || !passwordInput || !signInBtn || !errorBanner || !clinicList || !continueBtn || !backToLoginBtn) return;

  let selectedClinicId: string | null = null;

  function showView(view: 'login' | 'clinic' | 'noclinics') {
    loginView!.classList.add('hidden');
    clinicView!.classList.add('hidden');
    noClinicsView!.classList.add('hidden');
    if (view === 'login') loginView!.classList.remove('hidden');
    else if (view === 'clinic') clinicView!.classList.remove('hidden');
    else noClinicsView!.classList.remove('hidden');
  }

  function setError(message: string) {
    errorMessage!.textContent = message;
    errorBanner!.classList.remove('hidden');
  }

  function clearError() {
    errorBanner!.classList.add('hidden');
  }

  function setLoading(loading: boolean) {
    signInBtnText!.textContent = loading ? 'Signing in...' : 'Sign in →';
    signInBtnSpinner!.classList.toggle('hidden', !loading);
    signInBtn!.disabled = loading;
    emailInput!.disabled = loading;
    passwordInput!.disabled = loading;
  }

  togglePasswordBtn?.addEventListener('click', () => {
    if (!passwordInput) return;
    const isPassword = passwordInput.type === 'password';
    passwordInput.type = isPassword ? 'text' : 'password';
    togglePasswordBtn.textContent = isPassword ? '🔒' : '👁';
  });

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearError();
    setLoading(true);

    try {
      const response: LoginResponse = await login({
        email: emailInput!.value.trim(),
        password: passwordInput!.value,
      });

      setLoading(false);

      if (response.availableClinics && response.availableClinics.length > 1) {
        renderClinicSelection(response.availableClinics);
        showView('clinic');
      } else if (response.availableClinics && response.availableClinics.length === 1) {
        showView('clinic');
        selectClinic(response.availableClinics[0].clinicId);
      } else {
        showView('noclinics');
      }
    } catch (err) {
      setLoading(false);
      if (err instanceof Error) {
        setError(err.message || 'Invalid email or password. Please try again.');
      } else {
        setError('Invalid email or password. Please try again.');
      }
    }
  });

  function renderClinicSelection(clinics: ClinicInfo[]) {
    clinicList!.innerHTML = '';
    clinics.forEach((clinic) => {
      const monogram = clinic.clinicName
        .split(' ')
        .map((w) => w[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);

      const roleBadge = getRoleBadge(clinic.clinicMemberId);

      const cardEl = document.createElement('div');
      cardEl.className =
        'group relative flex items-center gap-4 px-4 py-3.5 rounded-2xl border transition-all duration-200 cursor-pointer hover:bg-slate-50';
      cardEl.dataset.clinicId = clinic.clinicId;

      cardEl.innerHTML = `
        <div class="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-700 font-bold text-sm group-hover:bg-emerald-100 transition-colors shrink-0">
          ${monogram}
        </div>
        <div class="flex-1 min-w-0">
          <div class="text-sm font-semibold text-slate-900 group-hover:text-emerald-700 transition-colors truncate">${escapeHtml(clinic.clinicName)}</div>
          <div class="text-[11px] text-slate-500 truncate">${escapeHtml(getClinicAddress(clinic.clinicId))}</div>
        </div>
        <div class="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-medium whitespace-nowrap">${roleBadge}</div>
        <div class="w-5 h-5 rounded-full border-2 border-slate-300 group-hover:border-emerald-400 transition-colors flex items-center justify-center shrink-0">
          <span class="w-2.5 h-2.5 rounded-full bg-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity"></span>
        </div>
      `;

      cardEl.addEventListener('click', () => selectClinic(clinic.clinicId));
      clinicList!.appendChild(cardEl);
    });
  }

  function selectClinic(clinicId: string) {
    selectedClinicId = clinicId;
    const cards = clinicList!.querySelectorAll<HTMLElement>('[data-clinic-id]');
    cards.forEach((c) => {
      const isSelected = c.dataset.clinicId === clinicId;
      if (isSelected) {
        c.className =
          'group relative flex items-center gap-4 px-4 py-3.5 rounded-2xl border border-emerald-400 bg-emerald-50 transition-all duration-200 cursor-pointer';
        const check = c.querySelector('.w-2.5.h-2.5') as HTMLElement | null;
        if (check) check.style.opacity = '1';
      } else {
        c.className =
          'group relative flex items-center gap-4 px-4 py-3.5 rounded-2xl border border-slate-200 transition-all duration-200 cursor-pointer hover:bg-slate-50';
        const check = c.querySelector('.w-2.5.h-2.5') as HTMLElement | null;
        if (check) check.style.opacity = '0';
      }
    });
    continueBtn!.disabled = false;
    continueBtn!.className =
      'w-full bg-brand-emerald hover:bg-brand-emeraldHover text-slate-950 font-bold py-3 px-6 rounded-2xl transition shadow-lg shadow-emerald-500/20';
  }

  continueBtn!.addEventListener('click', () => {
    if (!selectedClinicId) return;
    window.location.href = `/dashboard?clinicId=${encodeURIComponent(selectedClinicId)}`;
  });

  backToLoginBtn!.addEventListener('click', () => {
    showView('login');
  });

  const backToLoginBtn2 = document.getElementById('backToLoginBtn2');
  backToLoginBtn2?.addEventListener('click', () => {
    showView('login');
  });

  showView('login');
}

function getRoleBadge(memberId: string): string {
  const roles = ['Admin', 'Doctor', 'Receptionist', 'Practice Manager', 'Nurse'];
  const index = memberId.length % roles.length;
  return roles[index];
}

function getClinicAddress(clinicId: string): string {
  const addresses = [
    '123 Health Plaza, Chicago, IL 60611',
    '456 Medical Center Dr, New York, NY 10001',
    '789 Wellness Blvd, Los Angeles, CA 90015',
    '321 Care Avenue, Austin, TX 78701',
    '654 Clinic Rd, Seattle, WA 98101',
  ];
  return addresses[clinicId.length % addresses.length];
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
