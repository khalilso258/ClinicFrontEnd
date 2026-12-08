// src/features/auth/types/loginResponse.ts
export interface ClinicInfo {
  clinicId: string;
  clinicName: string;
  clinicMemberId: string;
}

export interface LoginResponse {
  outcome: number;
  accessToken: string;
  expiresAtUtc: string;
  selectionToken: string | null;
  availableClinics: ClinicInfo[] | null;
}

export interface LoginRequest {
  email: string;
  password: string;
}
