import type { Tenant, TenantStatus } from "@/types/tenant";

export function fullName(tenant: Pick<Tenant, "firstName" | "lastName">) {
  return `${tenant.firstName} ${tenant.lastName}`;
}

export function formatDate(value: string | null) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("de-DE", { timeZone: "Europe/Berlin" }).format(new Date(value));
}

export const statusConfig: Record<TenantStatus, { label: string; className: string }> = {
  APPLICANT: { label: "Applicant", className: "bg-sky-50 text-sky-700" },
  ACTIVE: { label: "Active", className: "bg-emerald-50 text-emerald-700" },
  FORMER: { label: "Former", className: "bg-slate-100 text-slate-600" },
  REJECTED: { label: "Rejected", className: "bg-rose-50 text-rose-700" },
};