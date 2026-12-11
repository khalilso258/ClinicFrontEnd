import { useRef, useState, type FormEvent } from "react";
import type { DocumentType, PatientDocument } from "../types/patient.types";
const types: DocumentType[] = [
  "ID / Passport",
  "Insurance Card",
  "Referral Letter",
  "Lab Report",
];
const sizeLabel = (bytes: number) =>
  bytes > 1_000_000
    ? `${(bytes / 1_000_000).toFixed(1)} MB`
    : `${Math.max(1, Math.round(bytes / 1000))} KB`;
interface Props {
  documents: PatientDocument[];
  onUpload: (file: File, type: DocumentType, description: string) => void | Promise<void>;
  onDelete: (document: PatientDocument) => void;
  onView: (document: PatientDocument) => void;
  onDownload: (document: PatientDocument) => void;
  uploading?: boolean;
  error?: string | null;
}
export function PatientDocumentsSection({
  documents,
  onUpload,
  onDelete,
  onView,
  onDownload,
  uploading = false,
  error,
}: Props) {
  const [showForm, setShowForm] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [type, setType] = useState<DocumentType>(types[0]);
  const [description, setDescription] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const save = async (event: FormEvent) => {
    event.preventDefault();
    if (!file) return;
    try {
      await onUpload(file, type, description);
      setFile(null);
      setDescription("");
      setShowForm(false);
      if (input.current) input.current.value = "";
    } catch {
      // The request error is displayed by the section.
    }
  };
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-xl font-medium text-slate-900">
            Patient Documents
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Securely stored files associated with this patient.
          </p>
        </div>
        <button
          onClick={() => setShowForm((open) => !open)}
          className="rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
        >
          + Upload Document
        </button>
      </div>
      {error && <p role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
      {showForm && (
        <form
          onSubmit={save}
          className="mt-5 grid gap-3 rounded-lg border border-indigo-100 bg-[#f0f3ff] p-4 lg:grid-cols-[1.4fr_1fr_1.2fr_auto] lg:items-end"
        >
          <label className="block">
            <span className="mb-1.5 block text-xs font-medium text-slate-600">
              Choose a file (PDF, JPG, PNG)
            </span>
            <input
              ref={input}
              type="file"
              accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
              required
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="block w-full text-xs text-slate-600 file:mr-3 file:rounded-md file:border-0 file:bg-white file:px-3 file:py-2 file:text-xs file:font-semibold file:text-slate-700"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-medium text-slate-600">
              Document Type
            </span>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as DocumentType)}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm"
            >
              {types.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-medium text-slate-600">
              Description
            </span>
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add a short description"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm"
            />
          </label>
          <button
            disabled={!file || uploading}
            className="rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {uploading ? "Uploading…" : "Save File"}
          </button>
        </form>
      )}
      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[850px] text-left">
          <thead>
            <tr className="border-b border-slate-100 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              {[
                "File Name",
                "Document Type",
                "Description",
                "File Size",
                "Upload Date",
                "Uploader",
                "Actions",
              ].map((item) => (
                <th key={item} className="px-3 py-3">
                  {item}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {documents.map((doc) => (
              <tr
                key={doc.id}
                className="border-b border-slate-100 last:border-0"
              >
                <td className="px-3 py-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-50 text-xs font-bold text-slate-600">
                      {doc.fileType.includes("pdf") ? "PDF" : "IMG"}
                    </span>
                    <span className="text-xs font-semibold text-slate-800">
                      {doc.fileName}
                    </span>
                  </div>
                </td>
                <td className="px-3 py-4">
                  <span className="whitespace-nowrap rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-medium text-slate-600">
                    {doc.documentType}
                  </span>
                </td>
                <td className="max-w-[170px] truncate px-3 py-4 text-xs text-slate-600">
                  {doc.description || "—"}
                </td>
                <td className="px-3 py-4 text-xs text-slate-600">
                  {sizeLabel(doc.fileSize)}
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-xs text-slate-600">
                  {new Date(`${doc.uploadedAt}T00:00:00`).toLocaleDateString(
                    "en-US",
                    { month: "short", day: "numeric", year: "numeric" },
                  )}
                </td>
                <td className="px-3 py-4 text-xs text-slate-600">
                  {doc.uploadedBy}
                </td>
                <td className="px-3 py-4">
                  <div className="flex items-center gap-2 text-xs font-semibold">
                    <button
                      onClick={() => onView(doc)}
                      className="text-teal-700 hover:text-teal-900"
                    >
                      View
                    </button>
                    <button
                      onClick={() => onDownload(doc)}
                      className="text-slate-600 hover:text-slate-900"
                    >
                      Download
                    </button>
                    <button
                      onClick={() => onDelete(doc)}
                      className="text-red-600 hover:text-red-800"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {documents.length === 0 && (
          <p className="py-10 text-center text-sm text-slate-500">
            No documents have been added.
          </p>
        )}
      </div>
    </section>
  );
}
