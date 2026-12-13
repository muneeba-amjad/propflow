import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { MobileNav } from "./mobile-nav";

export function Header() {
  return (
    <header className="flex h-16 items-center gap-4 border-b bg-white px-4 md:px-8">
      <MobileNav />

      <div className="relative w-full max-w-sm">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400"
          aria-hidden
        />
        <Input
          type="search"
          placeholder="Search tenants, rooms, streets…"
          aria-label="Search"
          className="pl-9"
        />
      </div>

      <div className="ml-auto flex items-center gap-3">
        <div className="hidden text-right sm:block">
          <p className="text-sm font-medium">Landlord</p>
          <p className="text-xs text-slate-500">Owner account</p>
        </div>
        <div
          aria-hidden
          className="flex size-9 items-center justify-center rounded-full bg-teal-50 text-sm font-semibold text-teal-700"
        >
          A
        </div>
      </div>
    </header>
  );
}