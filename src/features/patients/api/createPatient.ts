import { httpClient } from "../../../core/api/http";

export interface CreatePatientRequest {
  personalInformation: {
    firstName: string; lastName: string; dateOfBirth: string; gender: number;
    phoneNumber: string; email?: string; nationalId?: string; bloodType?: number; notes?: string;
  };
  address?: { country: string; city: string; district: string; street: string; details: string };
  emergencyContact?: { name: string; relationship: string; phoneNumber: string; alternatePhoneNumber: string };
}

export interface CreatedPatientDto { id: string; medicalRecordNumber: string; }

export async function createPatient(payload: CreatePatientRequest): Promise<CreatedPatientDto> {
  const response = await httpClient.post<CreatedPatientDto>("/api/patients", payload);
  return response.data;
}
