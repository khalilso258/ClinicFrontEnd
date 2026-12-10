import { useCallback, useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { getPatients, type PatientListItemDto } from '../api/getPatients';
import type { Patient, PatientFilters, PatientSortState } from '../types/patient.types';

const PAGE_SIZE = 20;

function mapPatient(dto: PatientListItemDto): Patient {
  const [firstName = '', ...lastNameParts] = dto.fullName.trim().split(/\s+/);

  return {
    id: dto.id,
    mrn: dto.medicalRecordNumber,
    firstName,
    lastName: lastNameParts.join(' '),
    dateOfBirth: '',
    gender: 'Other',
    phoneNumber: dto.phoneNumber,
    email: dto.email ?? undefined,
    registrationDate: dto.registrationDate,
    status: dto.status.toLowerCase() === 'active' ? 'Active' : 'Inactive',
    documents: [],
  };
}

export function usePatients() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [filters, setFilters] = useState<PatientFilters>({
    search: '',
    status: 'All',
    gender: 'All',
  });
  const [sort, setSort] = useState<PatientSortState>({
    field: 'registrationDate',
    direction: 'desc',
  });
  const [page, setPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [pageState, setPageState] = useState<'Loading' | 'Error' | 'Empty' | 'Default'>('Loading');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(async () => {
      setPageState('Loading');
      setError(null);

      try {
        const result = await getPatients({
          pageNumber: page,
          pageSize: PAGE_SIZE,
          ...(filters.search.trim() ? { search: filters.search.trim() } : {}),
          signal: controller.signal,
        });
        const mappedPatients = result.patients.map(mapPatient);
        setPatients(mappedPatients);
        setTotalItems(result.totalCount);
        setPageState(mappedPatients.length ? 'Default' : 'Empty');
      } catch (requestError) {
        if (controller.signal.aborted || axios.isCancel(requestError)) return;
        setError(requestError instanceof Error ? requestError.message : 'Unable to load patients. Please try again.');
        setPageState('Error');
      }
    }, 250);

    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [page, filters.search]);

  const filteredPatients = useMemo(() => patients
    .filter((patient) => filters.status === 'All' || patient.status === filters.status)
    .filter((patient) => filters.gender === 'All' || patient.gender === filters.gender)
    .sort((a, b) => {
      const comparison = sort.field === 'name'
        ? `${a.firstName} ${a.lastName}`.localeCompare(`${b.firstName} ${b.lastName}`)
        : a.registrationDate.localeCompare(b.registrationDate);
      return sort.direction === 'asc' ? comparison : -comparison;
    }), [patients, filters.status, filters.gender, sort]);

  const updateFilters = useCallback((updates: Partial<PatientFilters>) => {
    setFilters((current) => ({ ...current, ...updates }));
    if (updates.search !== undefined) setPage(1);
  }, []);

  const updateSort = useCallback((updates: Partial<PatientSortState>) => {
    setSort((current) => ({ ...current, ...updates }));
  }, []);

  const goToPage = useCallback((nextPage: number) => {
    setPage(Math.max(1, nextPage));
  }, []);

  return {
    patients,
    filteredPatients,
    paginatedPatients: filteredPatients,
    filters,
    updateFilters,
    sort,
    updateSort,
    page,
    pageSize: PAGE_SIZE,
    totalItems,
    totalPages: Math.ceil(totalItems / PAGE_SIZE),
    goToPage,
    pageState,
    error,
  };
}
