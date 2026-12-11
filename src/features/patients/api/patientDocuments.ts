import { httpClient } from "../../../core/api/http";

export interface PatientDocumentDto {
  id: string;
  fileName: string;
  documentType: string;
  description: string | null;
  uploader: string;
  uploadedAtUtc: string;
  fileSize: number;
}

export async function getPatientDocuments(patientId: string, pageNumber = 1, pageSize = 20, signal?: AbortSignal): Promise<PatientDocumentDto[]> {
  const response = await httpClient.get<PatientDocumentDto[]>(`/api/patients/${encodeURIComponent(patientId)}/documents`, { params: { pageNumber, pageSize }, signal });
  return response.data;
}

export async function uploadPatientDocument(patientId: string, file: File, documentType: number, description: string): Promise<PatientDocumentDto> {
  const data = new FormData();
  data.append("File", file);
  data.append("DocumentType", String(documentType));
  data.append("Description", description);
  const response = await httpClient.post<PatientDocumentDto>(`/api/patients/${encodeURIComponent(patientId)}/documents`, data, { headers: { "Content-Type": "multipart/form-data" } });
  return response.data;
}
