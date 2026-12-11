import { useEffect, useState, type FormEvent } from "react";

import type {
  Patient,
  PatientFormValues,
  PatientAddressFormValues,
  EmergencyContactFormValues,
  PatientAddress,
  EmergencyContact,
  Gender,
} from "../types/patient.types";

// ============================================
// Types
// ============================================

export type PatientFormMode = "create" | "edit";

export type PatientFormErrors = Partial<
  Record<
    "firstName" | "lastName" | "dateOfBirth" | "gender" | "phoneNumber",
    string
  >
>;

interface UsePatientFormOptions {
  mode?: PatientFormMode;
  patient?: Patient;
  onSave?: (patient: Patient) => void | Promise<void>;
}

// ============================================
// Constants
// ============================================

const MAX_PROFILE_PHOTO_SIZE = 5 * 1024 * 1024;

const ALLOWED_PROFILE_PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];

// ============================================
// Helpers
// ============================================

function createEmptyFormValues(): PatientFormValues {
  return {
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    gender: "",
    nationalId: "",
    bloodType: "",
    phoneNumber: "",
    email: "",
    notes: "",
    profilePhoto: null,

    address: {
      country: "",
      city: "",
      district: "",
      street: "",
      additionalDetails: "",
      state: "",
      postalCode: "",

      emergencyContact: {
        fullName: "",
        relationship: "",
        phoneNumber: "",
        alternatePhoneNumber: "",
        email: "",
      },
    },
  };
}

function getOptionalValue(value: string): string | undefined {
  const trimmedValue = value.trim();

  return trimmedValue || undefined;
}

function createMockId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

// ============================================
// Map Patient -> PatientFormValues
// ============================================

function mapPatientToFormValues(patient: Patient): PatientFormValues {
  const emptyValues = createEmptyFormValues();

  return {
    ...emptyValues,

    firstName: patient.firstName,
    lastName: patient.lastName,
    dateOfBirth: patient.dateOfBirth,
    gender: patient.gender,

    nationalId: patient.nationalId ?? "",
    bloodType: patient.bloodType ?? "",

    phoneNumber: patient.phoneNumber,
    email: patient.email ?? "",
    notes: patient.notes ?? "",

    address: {
      ...emptyValues.address,

      country: patient.address?.country ?? "",
      city: patient.address?.city ?? "",
      district: patient.address?.district ?? "",
      street: patient.address?.street ?? "",
      additionalDetails: patient.address?.additionalDetails ?? "",
      state: patient.address?.state ?? "",
      postalCode: patient.address?.postalCode ?? "",

      emergencyContact: {
        fullName: patient.address?.emergencyContact?.fullName ?? "",
        relationship: patient.address?.emergencyContact?.relationship ?? "",
        phoneNumber: patient.address?.emergencyContact?.phoneNumber ?? "",
        alternatePhoneNumber:
          patient.address?.emergencyContact?.alternatePhoneNumber ?? "",
        email: patient.address?.emergencyContact?.email ?? "",
      },
    },
  };
}

// ============================================
// Map PatientFormValues -> Patient
// ============================================

function mapFormValuesToPatient(
  values: PatientFormValues,
  existingPatient?: Patient,
): Patient {
  const addressValues = values.address;
  const emergencyValues = addressValues.emergencyContact;

  // Check whether the user entered any address information.
  const hasAddressData = [
    addressValues.country,
    addressValues.city,
    addressValues.district,
    addressValues.street,
    addressValues.additionalDetails,
    addressValues.state,
    addressValues.postalCode,
  ].some((value) => value.trim().length > 0);

  // Check whether the user entered any emergency contact information.
  const hasEmergencyContactData = [
    emergencyValues.fullName,
    emergencyValues.relationship,
    emergencyValues.phoneNumber,
    emergencyValues.alternatePhoneNumber,
    emergencyValues.email,
  ].some((value) => value.trim().length > 0);

  let emergencyContact: EmergencyContact | undefined;

  if (hasEmergencyContactData) {
    emergencyContact = {
      fullName: emergencyValues.fullName.trim(),
      relationship: emergencyValues.relationship.trim(),
      phoneNumber: emergencyValues.phoneNumber.trim(),

      ...(getOptionalValue(emergencyValues.alternatePhoneNumber) && {
        alternatePhoneNumber: getOptionalValue(
          emergencyValues.alternatePhoneNumber,
        ),
      }),

      ...(getOptionalValue(emergencyValues.email) && {
        email: getOptionalValue(emergencyValues.email),
      }),
    };
  }

  let address: PatientAddress | undefined;

  if (hasAddressData || hasEmergencyContactData) {
    address = {
      country: addressValues.country.trim(),
      city: addressValues.city.trim(),
      street: addressValues.street.trim(),

      ...(getOptionalValue(addressValues.district) && {
        district: getOptionalValue(addressValues.district),
      }),

      ...(getOptionalValue(addressValues.additionalDetails) && {
        additionalDetails: getOptionalValue(addressValues.additionalDetails),
      }),

      ...(getOptionalValue(addressValues.state) && {
        state: getOptionalValue(addressValues.state),
      }),

      ...(getOptionalValue(addressValues.postalCode) && {
        postalCode: getOptionalValue(addressValues.postalCode),
      }),

      ...(emergencyContact && { emergencyContact }),
    };
  }

  return {
    id: existingPatient?.id ?? createMockId("patient"),

    mrn: existingPatient?.mrn ?? createMockId("CLQ"),

    firstName: values.firstName.trim(),
    lastName: values.lastName.trim(),
    dateOfBirth: values.dateOfBirth,

    gender: values.gender as Gender,

    phoneNumber: values.phoneNumber.trim(),

    email: getOptionalValue(values.email),
    nationalId: getOptionalValue(values.nationalId),
    bloodType: values.bloodType || undefined,
    notes: getOptionalValue(values.notes),

    registrationDate:
      existingPatient?.registrationDate ?? new Date().toISOString(),

    status: existingPatient?.status ?? "Active",

    address,

    // Preserve documents when editing an existing patient.
    documents: existingPatient?.documents ?? [],
  };
}

// ============================================
// Custom Hook
// ============================================

export function usePatientForm({
  mode = "create",
  patient,
  onSave,
}: UsePatientFormOptions = {}) {
  // ------------------------------------------
  // State
  // ------------------------------------------

  const [values, setValues] = useState<PatientFormValues>(() => {
    if (mode === "edit" && patient) {
      return mapPatientToFormValues(patient);
    }

    return createEmptyFormValues();
  });

  const [errors, setErrors] = useState<PatientFormErrors>({});

  const [profilePhotoPreview, setProfilePhotoPreview] = useState<string | null>(
    null,
  );

  const [profilePhotoError, setProfilePhotoError] = useState<string>("");

  const [formError, setFormError] = useState<string>("");

  const [savedPatient, setSavedPatient] = useState<Patient | null>(null);

  // ------------------------------------------
  // Sync Form with Patient
  // ------------------------------------------

  useEffect(() => {
    if (mode === "edit" && patient) {
      setValues(mapPatientToFormValues(patient));
    } else {
      setValues(createEmptyFormValues());
    }

    setErrors({});
    setProfilePhotoError("");
    setFormError("");
    setSavedPatient(null);
  }, [mode, patient]);

  // ------------------------------------------
  // Profile Photo Preview
  // ------------------------------------------

  useEffect(() => {
    if (!values.profilePhoto) {
      setProfilePhotoPreview(null);
      return;
    }

    const objectUrl = URL.createObjectURL(values.profilePhoto);

    setProfilePhotoPreview(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [values.profilePhoto]);

  // ------------------------------------------
  // Update Personal Information
  // ------------------------------------------

  const updateField = <K extends keyof PatientFormValues>(
    field: K,
    value: PatientFormValues[K],
  ) => {
    setValues((previousValues) => ({
      ...previousValues,
      [field]: value,
    }));

    setErrors((previousErrors) => {
      const updatedErrors = { ...previousErrors };

      delete updatedErrors[field as keyof PatientFormErrors];

      return updatedErrors;
    });

    setFormError("");
  };

  // ------------------------------------------
  // Update Address
  // ------------------------------------------

  type AddressField = Exclude<
    keyof PatientAddressFormValues,
    "emergencyContact"
  >;

  const updateAddressField = <K extends AddressField>(
    field: K,
    value: PatientAddressFormValues[K],
  ) => {
    setValues((previousValues) => ({
      ...previousValues,

      address: {
        ...previousValues.address,
        [field]: value,
      },
    }));
  };

  // ------------------------------------------
  // Update Emergency Contact
  // ------------------------------------------

  const updateEmergencyContactField = <
    K extends keyof EmergencyContactFormValues,
  >(
    field: K,
    value: EmergencyContactFormValues[K],
  ) => {
    setValues((previousValues) => ({
      ...previousValues,

      address: {
        ...previousValues.address,

        emergencyContact: {
          ...previousValues.address.emergencyContact,
          [field]: value,
        },
      },
    }));
  };

  // ------------------------------------------
  // Form Validation
  // ------------------------------------------

  const validateForm = (): boolean => {
    const newErrors: PatientFormErrors = {};

    if (!values.firstName.trim()) {
      newErrors.firstName = "First name is required.";
    }

    if (!values.lastName.trim()) {
      newErrors.lastName = "Last name is required.";
    }

    if (!values.dateOfBirth.trim()) {
      newErrors.dateOfBirth = "Date of birth is required.";
    }

    if (!values.gender) {
      newErrors.gender = "Please select a gender.";
    }

    if (!values.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone number is required.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // ------------------------------------------
  // Handle Profile Photo
  // ------------------------------------------

  const handleProfilePhotoChange = (file: File | null) => {
    if (!file) {
      setValues((previousValues) => ({
        ...previousValues,
        profilePhoto: null,
      }));

      setProfilePhotoError("");
      return;
    }

    // Validate file type.
    if (!ALLOWED_PROFILE_PHOTO_TYPES.includes(file.type)) {
      setProfilePhotoError("Only JPG, PNG, and WebP images are allowed.");
      return;
    }

    // Validate file size.
    if (file.size > MAX_PROFILE_PHOTO_SIZE) {
      setProfilePhotoError("Image size must not exceed 5MB.");
      return;
    }

    setValues((previousValues) => ({
      ...previousValues,
      profilePhoto: file,
    }));

    setProfilePhotoError("");
  };

  // ------------------------------------------
  // Handle Submit
  // ------------------------------------------

  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setFormError("");

    // Editing requires an existing patient.
    if (mode === "edit" && !patient) {
      setFormError("The patient you are trying to edit could not be found.");
      return;
    }

    // Stop saving if validation fails.
    const isValid = validateForm();

    if (!isValid) {
      return;
    }

    // Convert Form Values into Patient.
    const patientToSave = mapFormValuesToPatient(values, patient);

    // Update local hook state.
    setSavedPatient(patientToSave);

    // Notify the parent component.
    setIsSaving(true);
    try {
      await onSave?.(patientToSave);
    } catch (requestError) {
      setFormError(requestError instanceof Error ? requestError.message : "Unable to save patient.");
    } finally {
      setIsSaving(false);
    }
  };

  // ------------------------------------------
  // Reset Form
  // ------------------------------------------

  const resetForm = () => {
    if (mode === "edit" && patient) {
      setValues(mapPatientToFormValues(patient));
    } else {
      setValues(createEmptyFormValues());
    }

    setErrors({});
    setProfilePhotoError("");
    setFormError("");
    setSavedPatient(null);
  };

  // ------------------------------------------
  // Return
  // ------------------------------------------

  return {
    mode,

    values,
    errors,

    profilePhotoPreview,
    profilePhotoError,

    formError,
    savedPatient,
    isSaving,

    updateField,
    updateAddressField,
    updateEmergencyContactField,

    validateForm,
    handleProfilePhotoChange,
    handleSubmit,
    resetForm,
  };
}
