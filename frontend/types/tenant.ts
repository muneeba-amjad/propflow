export const TENANT_STATUSES =[
    "APPLICANT",
    "ACTIVE",
    "FORMER",
    "REJECTED"
]

export type TenantStatus = typeof TENANT_STATUSES[number];
export type Tenant = {
    id: string;
    firstName: string;
    lastName: string;
    email: string | null;
    phone: string | null;
    birthDate: string | null; //"YYYY-MM-DD"
    nationality: string | null;
    previousAddress: string | null;
    notes: string | null;
    createdAt: string;
    status: TenantStatus; //ISO date-time, e.g. "2026-03-01T10:00:00.000Z"
};

export type TenantInput = Omit<Tenant, "id" | "createdAt"> & { birthDate: string | null };