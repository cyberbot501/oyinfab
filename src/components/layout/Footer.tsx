"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="mt-auto border-t border-[#e8e1d9] bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-12 md:grid-cols-4 lg:px-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#bd6f4d] bg-[#302b27] font-heading text-sm font-extrabold tracking-[0.08em] text-[#f4efe8]">
              OF
            </span>
            <span className="font-heading text-xl font-extrabold text-[#302b27]">
              Oyinfab
            </span>
          </div>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#756d65]">
            Considered everyday clothing, made to wear often and keep for years.
          </p>
        </div>

        <div>
          <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#302b27] uppercase">
            Shop
          </p>
          <ul className="mt-3 space-y-2 text-sm text-[#756d65]">
            <li>
              <Link href="/shop" className="hover:text-[#302b27]">
                All Apparel
              </Link>
            </li>
            <li>
              <Link href="/collections" className="hover:text-[#302b27]">
                Collections
              </Link>
            </li>
            <li>
              <Link href="/studio" className="hover:text-[#302b27]">
                Mannequin Studio
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#302b27] uppercase">
            Atelier
          </p>
          <ul className="mt-3 space-y-2 text-sm text-[#756d65]">
            <li>
              <Link href="/about" className="hover:text-[#302b27]">
                Our Story
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#302b27]">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/account" className="hover:text-[#302b27]">
                Account & Orders
              </Link>
            </li>
            <li>
              <Link href="/cart" className="hover:text-[#302b27]">
                Shopping Bag
              </Link>
            </li>
            <li>
              <Link href="/login" className="hover:text-[#302b27]">
                Sign In
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#eee8e1] bg-[#f7f3ee] py-4">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-6 text-xs text-[#756d65] lg:px-10">
          <span>© 2026 Oyinfab Atelier. All rights reserved.</span>
          <span className="font-mono text-[11px] text-[#302b27]">
            Designed for everyday wear
          </span>
        </div>
      </div>
    </footer>
  );
}
