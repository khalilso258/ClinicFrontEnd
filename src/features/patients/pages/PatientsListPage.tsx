
import { useNavigate } from "react-router-dom";
import { usePatients } from "../hooks/usePatients";
import { PatientTable } from "../components/PatientTable";

export function PatientsListPage() {
    const navigate = useNavigate();

    const {
        paginatedPatients,
        filters,
        updateFilters,
        sort,
        updateSort,
        page,
        totalPages,
        totalItems,
        pageSize,
        goToPage,
        pageState,
        error,
    } = usePatients();

    const isLoading = pageState === "Loading";
    const isError = pageState === "Error";
    const isEmpty = pageState === "Empty";

    return (
        <main className="min-h-screen bg-[#f9f9ff] p-6 lg:p-8">
            <div className="mx-auto max-w-7xl space-y-7">

                {/* Header */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-teal-700">
                            Clinic Management
                        </p>

                        <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-slate-900">
                            Patients
                        </h1>

                        <p className="mt-2 text-sm text-slate-500">
                            Manage patient records and personal information.
                        </p>
                    </div>

                    <button
                        onClick={() => navigate("/patients/new")}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-800"
                    >
                        <span className="text-lg">+</span>
                        Add Patient
                    </button>
                </div>

                {/* Filters */}
                <div className="flex flex-col gap-3 rounded-xl border border-slate-200/80 bg-white p-4 lg:flex-row">
                    <input
                        value={filters.search}
                        onChange={(e) =>
                            updateFilters({ search: e.target.value })
                        }
                        placeholder="Search by name, phone or MRN..."
                        className="min-w-0 flex-1 rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                    />

                    <select
                        value={filters.status}
                        onChange={(e) =>
                            updateFilters({
                                status: e.target.value as typeof filters.status,
                            })
                        }
                        className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-teal-600"
                    >
                        <option value="All">All Status</option>
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                    </select>

                    <select
                        value={`${sort.field}-${sort.direction}`}
                        onChange={(e) => {
                            const [field, direction] = e.target.value.split("-");
                            updateSort({
                                field: field as typeof sort.field,
                                direction: direction as typeof sort.direction,
                            });
                        }}
                        className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-teal-600"
                    >
                        <option value="registrationDate-desc">
                            Newest First
                        </option>
                        <option value="registrationDate-asc">
                            Oldest First
                        </option>
                        <option value="name-asc">Name A–Z</option>
                        <option value="name-desc">Name Z–A</option>
                    </select>
                </div>

                {/* Table Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-semibold text-slate-900">
                            Patient Directory
                        </h2>
                        <p className="mt-1 text-xs text-slate-500">
                            {totalItems} patients registered
                        </p>
                    </div>
                </div>

                {/* Content States */}
                {isLoading ? (
                    <div className="rounded-xl border border-slate-200 bg-white p-16 text-center">
                        <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-teal-700" />
                        <p className="mt-4 text-sm text-slate-500">
                            Loading patients...
                        </p>
                    </div>
                ) : isError ? (
                    <div className="rounded-xl border border-red-200 bg-white p-12 text-center">
                        <p className="font-semibold text-red-600">
                            Unable to load patients
                        </p>
                        <p className="mt-2 text-sm text-slate-500">{error}</p>
                    </div>
                ) : isEmpty ? (
                    <div className="rounded-xl border border-slate-200 bg-white p-16 text-center">
                        <p className="text-lg font-semibold text-slate-800">
                            No patients yet
                        </p>
                        <p className="mt-2 text-sm text-slate-500">
                            Add your first patient to get started.
                        </p>
                        <button
                            onClick={() => navigate("/patients/new")}
                            className="mt-5 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
                        >
                            Add Patient
                        </button>
                    </div>
                ) : (
                    <>
                        <PatientTable
                            patients={paginatedPatients}
                            onPatientClick={(id) => navigate(`/patients/${id}`)}
                        />

                        {/* Pagination */}
                        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                            <p className="text-sm text-slate-500">
                                Showing {totalItems === 0 ? 0 : (page - 1) * pageSize + 1}
                                {" - "}
                                {Math.min(page * pageSize, totalItems)} of {totalItems}
                            </p>

                            <div className="flex items-center gap-2">
                                <button
                                    disabled={page <= 1}
                                    onClick={() => goToPage(page - 1)}
                                    className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm disabled:opacity-40"
                                >
                                    Previous
                                </button>

                                <span className="px-3 text-sm text-slate-600">
                                    {page} / {Math.max(totalPages, 1)}
                                </span>

                                <button
                                    disabled={page >= totalPages}
                                    onClick={() => goToPage(page + 1)}
                                    className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm disabled:opacity-40"
                                >
                                    Next
                                </button>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </main>
    );
}
