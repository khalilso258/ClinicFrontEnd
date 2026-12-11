// src/features/auth/components/registrationModal.ts
import { registerAdmin } from '../api/registerAdmin';
import type { RegisterAdminRequest } from '../types/registerAdminRequest';

export function initRegistrationModal(): void {
  const heroForm = document.getElementById('heroRegistrationForm') as HTMLFormElement | null;
  const heroEmailInput = document.getElementById('heroEmailInput') as HTMLInputElement | null;
  const headerSignUpBtn = document.getElementById('headerSignUpBtn') as HTMLButtonElement | null;
  const modal = document.getElementById('registrationModal') as HTMLElement | null;
  const modalContainer = document.getElementById('modalContainer') as HTMLElement | null;
  const closeModalBtn = document.getElementById('closeModalBtn') as HTMLButtonElement | null;
  const adminEmailInput = document.getElementById('Email') as HTMLInputElement | null;
  const adminForm = document.getElementById('adminRegisterForm') as HTMLFormElement | null;
  const togglePasswordBtn = document.getElementById('togglePassword') as HTMLButtonElement | null;
  const passwordInput = document.getElementById('Password') as HTMLInputElement | null;

  function showErrorDialog(message: string) {
    const overlay = document.createElement('div');
    overlay.className = 'fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md';
    overlay.innerHTML = `
      <div class="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 border border-slate-100">
        <div class="flex items-center gap-3 mb-3">
          <div class="w-10 h-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center text-lg">!</div>
          <h3 class="font-serif text-xl text-slate-900">Registration Failed</h3>
        </div>
        <p class="text-sm text-slate-600 mb-5">${escapeHtml(message)}</p>
        <button class="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2.5 rounded-xl transition">Close</button>
      </div>`;
    document.body.appendChild(overlay);
    overlay.querySelector('button')!.addEventListener('click', () => overlay.remove());
    overlay.addEventListener('click', (e) => { if (e.target === overlay) overlay.remove(); });
  }

  function escapeHtml(s: string) {
    return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }

  if (!modal || !modalContainer || !adminForm) return;

  function open(prefilledEmail = '') {
    if (prefilledEmail && adminEmailInput) adminEmailInput.value = prefilledEmail;
    modal!.classList.remove('opacity-0', 'pointer-events-none');
    modalContainer!.classList.remove('scale-95');
    modalContainer!.classList.add('scale-100');
    document.body.style.overflow = 'hidden';
    const firstName = document.getElementById('FirstName') as HTMLInputElement | null;
    if (firstName) setTimeout(() => firstName.focus(), 150);
  }

  function close() {
    modal!.classList.add('opacity-0', 'pointer-events-none');
    modalContainer!.classList.remove('scale-100');
    modalContainer!.classList.add('scale-95');
    document.body.style.overflow = '';
  }

  heroForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    open(heroEmailInput?.value.trim() ?? '');
  });

  headerSignUpBtn?.addEventListener('click', () => {
    open(heroEmailInput?.value.trim() ?? '');
  });

  closeModalBtn?.addEventListener('click', close);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('pointer-events-none')) close();
  });

  togglePasswordBtn?.addEventListener('click', () => {
    if (!passwordInput) return;
    const isPassword = passwordInput.type === 'password';
    passwordInput.type = isPassword ? 'text' : 'password';
    togglePasswordBtn.textContent = isPassword ? '🔒' : '👁';
  });

  adminForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(adminForm);
    const payload: RegisterAdminRequest = {
      firstName: String(fd.get('FirstName') ?? ''),
      lastName: String(fd.get('LastName') ?? ''),
      email: String(fd.get('Email') ?? ''),
      password: String(fd.get('Password') ?? ''),
      phoneNumber: String(fd.get('PhoneNumber') ?? ''),
      clinicName: String(fd.get('ClinicName') ?? ''),
      clinicAddress: String(fd.get('ClinicAddress') ?? ''),
      clinicPhoneNumber: String(fd.get('ClinicPhoneNumber') ?? ''),
      timeZoneId: String(fd.get('TimeZoneId') ?? ''),
    };
      try {
      await registerAdmin(payload);
      alert(`Account created successfully for ${payload.firstName} ${payload.lastName} (${payload.clinicName})!`);
      close();
    } catch (err) {
      const msg = 'Something went wrong. Please try again later.';
      showErrorDialog(msg);
    }
  });
}
