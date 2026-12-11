import type { Patient, PatientDocument } from "../types/patient.types";

export const mockPatientProfile: Patient = {
  id: "p-001", mrn: "MRN-2024-0041", firstName: "Marcus", lastName: "Chen",
  dateOfBirth: "1986-05-14", gender: "Male", phoneNumber: "+1 (415) 555-0142",
  email: "marcus.chen@example.com", nationalId: "US-••••-4821", bloodType: "O+",
  notes: "Prefers appointment reminders by text. Please contact Elena for urgent matters.",
  registrationDate: "2024-02-08", status: "Active",
  documents: [],
  address: { country: "United States", city: "San Francisco", district: "Pacific Heights", street: "1842 Pine Street", additionalDetails: "Apartment 5B", emergencyContact: { fullName: "Elena Chen", relationship: "Spouse", phoneNumber: "+1 (415) 555-0173", alternatePhoneNumber: "+1 (415) 555-0190" } },
};

export const mockPatientDocuments: PatientDocument[] = [
  { id: "doc-1", fileName: "Marcus_Chen_ID.pdf", fileSize: 1_240_000, fileType: "application/pdf", documentType: "ID / Passport", description: "Government issued photo identification", uploadedAt: "2024-02-08", uploadedBy: "A. Rivera" },
  { id: "doc-2", fileName: "Insurance_Card_Front.jpg", fileSize: 842_000, fileType: "image/jpeg", documentType: "Insurance Card", description: "Current coverage card, front side", uploadedAt: "2024-02-08", uploadedBy: "A. Rivera" },
  { id: "doc-3", fileName: "Referral_Letter.pdf", fileSize: 564_000, fileType: "application/pdf", documentType: "Referral Letter", description: "Referral from primary care provider", uploadedAt: "2024-02-12", uploadedBy: "M. Patel" },
  { id: "doc-4", fileName: "Annual_Lab_Report.pdf", fileSize: 2_450_000, fileType: "application/pdf", documentType: "Lab Report", description: "Annual screening results", uploadedAt: "2024-03-01", uploadedBy: "M. Patel" },
];
