import Link from "next/link";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { StatusBadge } from "./status-badge";
import { TenantActions } from "./tenant-actions";
import { fullName } from "@/lib/tenant-utils";
import type { Tenant } from "@/types/tenant";

type TenantTableProps = {
  tenants: Tenant[];
  onDelete: (id: string) => void;
};

export function TenantTable({ tenants, onDelete }: TenantTableProps) {
  if (tenants.length === 0) {
    return (
      <div className="rounded-xl border border-dashed bg-white p-10 text-center">
        <p className="font-medium">No tenants yet</p>
        <p className="mt-1 text-sm text-slate-500">Add your first tenant to get started.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border bg-white">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Contact</TableHead>
            <TableHead className="hidden lg:table-cell">Previous address</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="w-12">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tenants.map((tenant) => (
            <TableRow key={tenant.id}>
              <TableCell>
                <Link href={`/tenants/${tenant.id}`} className="font-medium hover:underline">
                  {fullName(tenant)}
                </Link>
                <div className="text-xs text-slate-500">{tenant.nationality ?? "—"}</div>
              </TableCell>
              <TableCell>
                <div className="text-sm">{tenant.email ?? "No email"}</div>
                <div className="text-xs text-slate-500">{tenant.phone ?? "No phone"}</div>
              </TableCell>
              <TableCell className="hidden max-w-xs truncate lg:table-cell">
                {tenant.previousAddress ?? "—"}
              </TableCell>
              <TableCell>
                <StatusBadge status={tenant.status} />
              </TableCell>
              <TableCell>
                <TenantActions tenant={tenant} onDelete={onDelete} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}