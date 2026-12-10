export type PatientStatus = "Active" | "Inactive";

export type Gender = "Male" | "Female" | "Other";
export type BloodType =
    | "A+"
    | "A-"
    | "B+"
    | "B-"
    | "AB+"
    | "AB-"
    | "O+"
    | "O-";

export type PatientDocumentType =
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
    email?: string;
}

export interface PatientAddress {
    street: string;
    city: string;
    state?: string;
    postalCode?: string;
    country: string;
    emergencyContact?: EmergencyContact;
}

export interface PatientDocument {
    id: string;
    fileName: string;
    fileSize: number;
    fileType: string;
    documentType: PatientDocumentType;
    description?: string;
    uploadedAt: string;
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
    profilePhoto?: string;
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

export type PatientPageState =
    | "Default"
    | "Empty"
    | "Loading"
    | "Error";