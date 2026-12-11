import { useState } from "react";
import { mockPatientDocuments, mockPatientProfile } from "../data/mockPatientProfile";
import type { DocumentType, Patient, PatientDocument } from "../types/patient.types";

export function usePatientProfile() {
  const [patient, setPatient] = useState<Patient>(mockPatientProfile);
  const [documents, setDocuments] = useState<PatientDocument[]>(mockPatientDocuments);
  const [activeTab, setActiveTab] = useState<"overview" | "documents">("overview");
  const [pendingStatus, setPendingStatus] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<PatientDocument | null>(null);

  const toggleStatus = () => { setPatient((current) => ({ ...current, status: current.status === "Active" ? "Inactive" : "Active" })); setPendingStatus(false); };
  const uploadDocument = (file: File, documentType: DocumentType, description: string) => {
    setDocuments((current) => [{ id: `doc-${Date.now()}`, fileName: file.name, fileSize: file.size, fileType: file.type || "application/octet-stream", documentType, description, uploadedAt: new Date().toISOString().slice(0, 10), uploadedBy: "You" }, ...current]);
  };
  const deleteDocument = () => { if (pendingDelete) setDocuments((current) => current.filter((item) => item.id !== pendingDelete.id)); setPendingDelete(null); };
  const viewDocument = (document: PatientDocument) => window.alert(`Preview: ${document.fileName}`);
  const downloadDocument = (document: PatientDocument) => window.alert(`Download: ${document.fileName}`);
  return { patient, setPatient, documents, activeTab, setActiveTab, pendingStatus, setPendingStatus, pendingDelete, setPendingDelete, toggleStatus, uploadDocument, deleteDocument, viewDocument, downloadDocument };
}
