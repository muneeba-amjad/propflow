"use client";
import { NavLinks } from "./nav-links";


export const Sidebar = () => {

  return (
    <aside className="hidden md:flex w-60 flex-col corder-r bg-white px-4 py-6">
      <div className="px-3 pb-6 text-lg font-bold">
        Prop <span className="text-teal-700">Flow</span>DE
      </div>
      <NavLinks/>
    </aside>
  );
};