"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { TenantTable } from "@/components/tenants/tenant-table";
import { tenants as initialTenants } from "@/data/tenants";
import { fullName } from "@/lib/tenant-utils";
import type { Tenant } from "@/types/tenant";

export default function TenantsPage() {
  const [tenantList, setTenantList] = useState<Tenant[]>(initialTenants);

  function handleDelete(id: string) {
    const removed = tenantList.find((t) => t.id === id);
    setTenantList((prev) => prev.filter((t) => t.id !== id));
    if (removed) toast.success(`${fullName(removed)} deleted`);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Tenants</h1>
          <p className="text-sm text-slate-500">{tenantList.length} tenants</p>
        </div>
        <Button disabled>
          <Plus /> Add tenant
        </Button>
      </div>
      <TenantTable tenants={tenantList} onDelete={handleDelete} />
    </div>
  );
}