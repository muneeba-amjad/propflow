import Link from "next/link";
import { notFound } from "next/navigation";
import { tenants } from "@/data/tenants";
import { StatusBadge } from "@/components/tenants/status-badge";
import { formatDate, fullName } from "@/lib/tenant-utils";

type ProfilePageProps = {
  params: Promise<{ id: string }>;
};

export default async function TenantProfilePage({ params }: ProfilePageProps) {
  const { id } = await params;
  const tenant = tenants.find((t) => t.id === id);

  if (!tenant) notFound();

  const details = [
    { label: "Email", value: tenant.email ?? "—" },
    { label: "Phone", value: tenant.phone ?? "—" },
    { label: "Birth date", value: formatDate(tenant.birthDate) },
    { label: "Nationality", value: tenant.nationality ?? "—" },
    { label: "Previous address", value: tenant.previousAddress ?? "—" },
    { label: "Added on", value: formatDate(tenant.createdAt) },
  ];

  return (
    <div className="space-y-6">
      <Link href="/tenants" className="text-sm font-medium text-teal-700 hover:underline">
        ← All tenants
      </Link>

      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-semibold">{fullName(tenant)}</h1>
        <StatusBadge status={tenant.status} />
      </div>

      <dl className="grid gap-4 rounded-xl border bg-white p-6 sm:grid-cols-2">
        {details.map((item) => (
          <div key={item.label}>
            <dt className="text-xs text-slate-500">{item.label}</dt>
            <dd className="mt-1 text-sm font-medium">{item.value}</dd>
          </div>
        ))}
      </dl>

      {tenant.notes && (
        <div className="rounded-xl border bg-white p-6">
          <h2 className="text-sm font-semibold">Notes</h2>
          <p className="mt-2 text-sm text-slate-600">{tenant.notes}</p>
        </div>
      )}
    </div>
  );
}