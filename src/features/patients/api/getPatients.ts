import { httpClient } from '../../../core/api/http';

export interface PatientListItemDto {
  id: string;
  medicalRecordNumber: string;
  fullName: string;
  phoneNumber: string;
  email: string | null;
  registrationDate: string;
  status: string;
}

export interface PatientsPageDto {
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  patients: PatientListItemDto[];
}

export async function getPatients(params: {
  pageNumber: number;
  pageSize: number;
  search?: string;
  signal?: AbortSignal;
}): Promise<PatientsPageDto> {
  const { signal, ...query } = params;
  const response = await httpClient.get<PatientsPageDto>('/api/patients', { params: query, signal });
  return response.data;
}
