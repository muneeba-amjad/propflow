"use client";
import { Suspense } from "react";
import { NavLinks } from "./nav-links";

function NavLinksFallback() {
  return (
    <div className="flex flex-col gap-1" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="h-9 rounded-lg bg-slate-100" />
      ))}
    </div>
  );
}
export const Sidebar = () => {

  return (
    <aside className="hidden md:flex w-60 flex-col corder-r bg-white px-4 py-6">
      <div className="px-3 pb-6 text-lg font-bold">
        Prop <span className="text-teal-700">Flow</span>DE
      </div>
        <Suspense fallback={<NavLinksFallback />}></Suspense>
      <NavLinks/>
    </aside>
  );
};