import { useEffect, useState } from "react";
import { getPatientById } from "../api/getPatientById";
import { getPatientDocuments, uploadPatientDocument, type PatientDocumentDto } from "../api/patientDocuments";
import {
  mockPatientDocuments,
  mockPatientProfile,
} from "../data/mockPatientProfile";
import type {
  DocumentType,
  Patient,
  PatientDocument,
} from "../types/patient.types";

const documentTypeIds: Record<DocumentType, number> = {
  "ID / Passport": 1,
  "Insurance Card": 2,
  "Referral Letter": 3,
  "Lab Report": 4,
};

function mapDocument(dto: PatientDocumentDto): PatientDocument {
  const knownTypes: Record<string, DocumentType> = {
    ID: "ID / Passport", Passport: "ID / Passport", Insurance: "Insurance Card",
    Referral: "Referral Letter", LabReport: "Lab Report", MedicalRecord: "Lab Report",
  };
  const extension = dto.fileName.split(".").pop()?.toLowerCase();
  return {
    id: dto.id, fileName: dto.fileName, fileSize: dto.fileSize,
    fileType: extension === "pdf" ? "application/pdf" : `image/${extension === "jpg" ? "jpeg" : extension || "unknown"}`,
    documentType: knownTypes[dto.documentType] ?? dto.documentType as PatientDocument["documentType"], description: dto.description ?? "",
    uploadedAt: dto.uploadedAtUtc.slice(0, 10), uploadedBy: dto.uploader,
  };
}

export function usePatientProfile(patientId?: string) {
  const [patient, setPatient] = useState<Patient>(mockPatientProfile);
  const [loading, setLoading] = useState(Boolean(patientId));
  const [error, setError] = useState<string | null>(null);
  const [documents, setDocuments] = useState<PatientDocument[]>(() => patientId ? [] : mockPatientDocuments);
  const [documentsError, setDocumentsError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [activeTab, setActiveTab] = useState<"overview" | "documents">(
    "overview",
  );
  const [pendingStatus, setPendingStatus] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<PatientDocument | null>(
    null,
  );

  useEffect(() => {
    if (!patientId) return;
    const controller = new AbortController();
    setDocumentsError(null);
    getPatientDocuments(patientId, 1, 20, controller.signal)
      .then((items) => setDocuments(items.map(mapDocument)))
      .catch((requestError: unknown) => {
        if (controller.signal.aborted) return;
        setDocumentsError(requestError instanceof Error ? requestError.message : "Unable to load patient documents.");
      });
    return () => controller.abort();
  }, [patientId]);

  useEffect(() => {
    if (!patientId) {
      setLoading(false);
      return;
    }
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    getPatientById(patientId, controller.signal)
      .then((dto) => {
        const bloodTypes: Record<string, Patient["bloodType"]> = {
          APositive: "A+",
          ANegative: "A-",
          BPositive: "B+",
          BNegative: "B-",
          ABPositive: "AB+",
          ABNegative: "AB-",
          OPositive: "O+",
          ONegative: "O-",
        };
        const gender = ["Male", "Female", "Other"].includes(dto.gender)
          ? (dto.gender as Patient["gender"])
          : "Other";
        setPatient({
          id: dto.id,
          mrn: dto.medicalRecordNumber,
          firstName: dto.firstName,
          lastName: dto.lastName,
          dateOfBirth: dto.dateOfBirth,
          gender,
          phoneNumber: dto.phoneNumber,
          email: dto.email ?? undefined,
          nationalId: dto.nationalId ?? undefined,
          bloodType: dto.bloodType ? bloodTypes[dto.bloodType] : undefined,
          notes: dto.notes ?? undefined,
          registrationDate: dto.createdAtUtc.slice(0, 10),
          status: dto.isActive ? "Active" : "Inactive",
          address: dto.address
            ? {
                country: dto.address.country,
                city: dto.address.city,
                district: dto.address.district,
                street: dto.address.street,
                additionalDetails: dto.address.details ?? undefined,
                emergencyContact: dto.address.emergencyContact
                  ? {
                      fullName: dto.address.emergencyContact.name,
                      relationship: dto.address.emergencyContact.relationship,
                      phoneNumber: dto.address.emergencyContact.phoneNumber,
                      alternatePhoneNumber:
                        dto.address.emergencyContact.alternatePhoneNumber ??
                        undefined,
                    }
                  : undefined,
              }
            : undefined,
          documents: [],
        });
        setLoading(false);
      })
      .catch((requestError: unknown) => {
        if (controller.signal.aborted) return;
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Unable to load patient details.",
        );
        setLoading(false);
      });
    return () => controller.abort();
  }, [patientId]);

  const toggleStatus = () => {
    setPatient((current) => ({
      ...current,
      status: current.status === "Active" ? "Inactive" : "Active",
    }));
    setPendingStatus(false);
  };
  const uploadDocument = async (
    file: File,
    documentType: DocumentType,
    description: string,
  ) => {
    if (patientId) {
      setUploading(true);
      setDocumentsError(null);
      try {
        const created = await uploadPatientDocument(patientId, file, documentTypeIds[documentType], description);
        setDocuments((current) => [mapDocument(created), ...current]);
      } catch (requestError) {
        setDocumentsError(requestError instanceof Error ? requestError.message : "Unable to upload document.");
        throw requestError;
      } finally {
        setUploading(false);
      }
      return;
    }
    setDocuments((current) => [
      {
        id: `doc-${Date.now()}`,
        fileName: file.name,
        fileSize: file.size,
        fileType: file.type || "application/octet-stream",
        documentType,
        description,
        uploadedAt: new Date().toISOString().slice(0, 10),
        uploadedBy: "You",
      },
      ...current,
    ]);
  };
  const deleteDocument = () => {
    if (pendingDelete)
      setDocuments((current) =>
        current.filter((item) => item.id !== pendingDelete.id),
      );
    setPendingDelete(null);
  };
  const viewDocument = (document: PatientDocument) =>
    window.alert(`Preview: ${document.fileName}`);
  const downloadDocument = (document: PatientDocument) =>
    window.alert(`Download: ${document.fileName}`);
  return {
    patient,
    setPatient,
    documents,
    activeTab,
    setActiveTab,
    pendingStatus,
    setPendingStatus,
    pendingDelete,
    setPendingDelete,
    toggleStatus,
    uploadDocument,
    deleteDocument,
    viewDocument,
    downloadDocument,
    loading,
    error,
    documentsError,
    uploading,
  };
}
