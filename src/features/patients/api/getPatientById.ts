import { httpClient } from "../../../core/api/http";

export interface PatientDetailsDto {
  id: string;
  firstName: string;
  lastName: string;
  medicalRecordNumber: string;
  dateOfBirth: string;
  gender: string;
  phoneNumber: string;
  email: string | null;
  nationalId: string | null;
  bloodType: string | null;
  notes: string | null;
  isActive: boolean;
  createdAtUtc: string;
  address: null | {
    country: string;
    city: string;
    district: string;
    street: string;
    details: string | null;
    emergencyContact: null | {
      name: string;
      relationship: string;
      phoneNumber: string;
      alternatePhoneNumber: string | null;
    };
  };
}

export async function getPatientById(patientId: string, signal?: AbortSignal): Promise<PatientDetailsDto> {
  const response = await httpClient.get<PatientDetailsDto>(`/api/patients/${encodeURIComponent(patientId)}`, { signal });
  return response.data;
}
