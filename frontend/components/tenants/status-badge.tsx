import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { statusConfig } from "@/lib/tenant-utils";
import type { TenantStatus } from "@/types/tenant";

export function StatusBadge({ status }: { status: TenantStatus }) {
  const { label, className } = statusConfig[status];
  return (
    <Badge variant="secondary" className={cn("font-medium", className)}>
      {label}
    </Badge>
  );
}