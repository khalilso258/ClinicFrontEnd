// src/features/auth/types/registerAdminRequest.ts
export interface RegisterAdminRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phoneNumber: string;
  clinicName: string;
  clinicAddress: string;
  clinicPhoneNumber: string;
  timeZoneId: string;
}
