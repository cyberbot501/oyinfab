"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Grid2X2,
  FolderKanban,
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
} from "lucide-react";
import { cn } from "@/utils/cn";

const ADMIN_NAV = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/categories", label: "Categories", icon: FolderKanban },
  { href: "/admin/collections", label: "Collections", icon: Grid2X2 },
  { href: "/admin/orders", label: "Orders & Studio", icon: ShoppingCart },
  { href: "/admin/customers", label: "Customers", icon: Users },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full shrink-0 border-b border-[#e8e1d9] bg-[#302b27] p-5 text-white lg:min-h-screen lg:w-64 lg:border-r lg:border-b-0">
      <Link href="/admin" className="flex items-center gap-2.5 pb-6">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#bd6f4d] bg-[#24211e] font-heading text-sm font-extrabold text-[#f4efe8]">
          OF
        </span>
        <div>
          <p className="font-heading text-base leading-none font-extrabold text-white">
            Oyinfab
          </p>
          <p className="mt-0.5 font-mono text-[10px] tracking-[0.2em] text-[#f4efe8] uppercase">
            Admin Console
          </p>
        </div>
      </Link>

      <nav className="flex flex-wrap gap-1.5 lg:flex-col">
        {ADMIN_NAV.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-colors",
                active
                  ? "border border-[#bd6f4d]/70 bg-[#24211e] text-[#f4efe8]"
                  : "text-white/80 hover:bg-white/10 hover:text-white"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
