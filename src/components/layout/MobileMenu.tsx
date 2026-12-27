"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Shield, X } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/utils/cn";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/collections", label: "Collections" },
  { href: "/account#order-history", label: "Order History" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/cart", label: "Shopping Cart" },
];

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const { isAdmin, isAuthenticated } = useAuth();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#24211e]/35 backdrop-blur-xs"
      />
      <aside className="fixed inset-y-0 left-0 z-10 flex w-72 flex-col border-r border-[#bd6f4d]/40 bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#e8e1d9] pb-4">
          <span className="font-heading text-xl font-extrabold text-[#302b27]">
            Oyinfab
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#e8e1d9]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="mt-6 flex flex-1 flex-col gap-2">
          {LINKS.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`) || (link.href === "/collections" && pathname.startsWith("/category"));
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className={cn(
                  "rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors",
                  active
                    ? "bg-[#302b27] text-[#f4efe8]"
                    : "text-[#24211e] hover:bg-[#f4efe8] hover:text-[#302b27]"
                )}
              >
                {link.label}
              </Link>
            );
          })}

          {isAdmin && (
            <Link
              href="/admin"
              onClick={onClose}
              className="mt-2 flex items-center gap-2 rounded-xl border border-[#bd6f4d] bg-[#24211e] px-4 py-2.5 text-sm font-bold text-[#f4efe8]"
            >
              <Shield className="h-4 w-4" />
              Admin Dashboard
            </Link>
          )}
        </nav>

        <div className="border-t border-[#e8e1d9] pt-4">
          <Link
            href={isAuthenticated ? "/account" : "/login"}
            onClick={onClose}
            className="block rounded-full bg-[#302b27] py-2.5 text-center text-xs font-bold tracking-wider text-white uppercase"
          >
            {isAuthenticated ? "My Account" : "Sign In"}
          </Link>
        </div>
      </aside>
    </div>
  );
}
