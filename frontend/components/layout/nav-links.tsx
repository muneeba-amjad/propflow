"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import{LayoutDashboard, DoorOpen, Users, Wallet, Settings, Icon} from "lucide-react";
import {cn} from "@/lib/utils";
import type {LucideIcon} from "lucide-react";

type NavLinksProps = {
  onNavigate?: () => void;
};
export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};
const navItems = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard"
  },
  {
    label: "Properties",
    icon: DoorOpen,
    href: "/properties"
  },
  {
    label: "Tenants",
    icon: Users,
    href: "/tenants"
  },
  {
    label: "Payments",
    icon: Wallet,
    href: "/payments"
  },
  {
    label: "Settings",
    icon: Settings,
    href: "/settings"
  }
];

export const NavLinks = ({ onNavigate }: NavLinksProps) => {     
  const pathname = usePathname() ?? "/";

return (
     <nav className="flex gap-1 flex-col">
      {navItems.map(({href, label, icon: Icon}) => {
        const active = pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
             onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn
              ("flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm",
               active ? "bg-teal-50 font-semibold text-teal-700" 
               : "text-slate-600 hover:bg-slate-100")}
            >
              <Icon className="size-4"/>
              {label}
            </Link>)
          }
        )}
    </nav>
);

}