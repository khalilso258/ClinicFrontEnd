export type PatientStatus = "Active" | "Inactive";
export type Gender = "Male" | "Female" | "Other";
export type BloodType = "A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-";
export type DocumentType =
  | "ID / Passport"
  | "Insurance Card"
  | "Referral Letter"
  | "Lab Report";
export type PatientDocumentType =
  | DocumentType
  | "Medical Report"
  | "Prescription"
  | "Lab Result"
  | "Imaging"
  | "Insurance"
  | "Other";

export interface EmergencyContact {
  fullName: string;
  relationship: string;
  phoneNumber: string;
  alternatePhoneNumber?: string;
  email?: string;
}

export interface PatientAddress {
  country: string;
  city: string;
  district?: string;
  street: string;
  additionalDetails?: string;
  emergencyContact?: EmergencyContact;
  state?: string;
  postalCode?: string;
}

export interface PatientDocument {
  id: string;
  fileName: string;
  fileSize: number;
  fileType: string;
  documentType: PatientDocumentType;
  description?: string;
  uploadedAt: string;
  uploadedBy?: string;
  fileUrl?: string;
}

export interface Patient {
  id: string;
  mrn: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: Gender;
  phoneNumber: string;
  email?: string;
  nationalId?: string;
  bloodType?: BloodType;
  notes?: string;
  registrationDate: string;
  status: PatientStatus;
  address?: PatientAddress;
  documents: PatientDocument[];
}

export type PatientSortField = "name" | "registrationDate";
export type SortDirection = "asc" | "desc";
export interface PatientFilters {
  search: string;
  status: PatientStatus | "All";
  gender: Gender | "All";
}
export interface PatientSortState {
  field: PatientSortField;
  direction: SortDirection;
}
export interface PatientPagination {
  page: number;
  pageSize: number;
}
export type PatientPageState = "Default" | "Empty" | "Loading" | "Error";

export interface EmergencyContactFormValues {
  fullName: string;
  relationship: string;
  phoneNumber: string;
  alternatePhoneNumber: string;
  email: string;
}

export interface PatientAddressFormValues {
  country: string;
  city: string;
  district: string;
  street: string;
  additionalDetails: string;
  state: string;
  postalCode: string;
  emergencyContact: EmergencyContactFormValues;
}
export interface PatientFormValues {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: Gender | "";
  nationalId: string;
  bloodType: BloodType | "";
  phoneNumber: string;
  email: string;
  notes: string;
  profilePhoto: File | null;
  address: PatientAddressFormValues;
}
