"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Search, Shield, ShoppingBag, User } from "lucide-react";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { cn } from "@/utils/cn";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/collections", label: "Collections" },
  { href: "/account#order-history", label: "History" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { isAuthenticated, isAdmin, isLoading, user } = useAuth();
  const { itemCount, openDrawer } = useCart();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [clientMounted, setClientMounted] = useState(false);

  useEffect(() => {
    setClientMounted(true);
  }, []);

  if (pathname.startsWith("/admin")) {
    return null;
  }

  const authReady = clientMounted && !isLoading;

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    setSearchOpen(false);
    router.push(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : "/shop");
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#e8e1d9] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 lg:px-10">
          {/* Left: Brand Wordmark */}
          <Link href="/" className="flex items-center gap-2">
            <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#bd6f4d] bg-[#302b27] font-heading text-sm font-extrabold tracking-[0.08em] text-[#f4efe8]">
              OF
            </span>
            <span className="font-heading text-xl font-extrabold tracking-tight text-[#302b27]">
              Oyinfab
            </span>
          </Link>

          {/* Center: Editorial Links */}
          <nav className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href) || (item.href === "/collections" && pathname.startsWith("/category"));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative text-xs font-semibold tracking-wide transition-colors",
                    active
                      ? "text-[#302b27]"
                      : "text-[#756d65] hover:text-[#24211e]"
                  )}
                >
                  {item.label}
                  {active && (
                    <span className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-[#bd6f4d]" />
                  )}
                </Link>
              );
            })}

            {authReady && isAdmin && (
              <Link
                href="/admin"
                className="inline-flex items-center gap-1 rounded-full border border-[#bd6f4d] bg-[#302b27] px-3 py-1 text-[11px] font-bold text-[#f4efe8] transition-colors hover:bg-[#24211e]"
              >
                <Shield className="h-3 w-3" />
                Admin
              </Link>
            )}
          </nav>

          {/* Right: Search, Menu, Account, Cart */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Toggle search"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-transparent text-[#24211e] transition-colors hover:border-[#e2d9d0] hover:bg-[#f4efe8]"
            >
              <Search className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-transparent text-[#24211e] hover:bg-[#f4efe8] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>

            <Link
              href={authReady && isAuthenticated ? "/account" : "/login"}
              aria-label={authReady && isAuthenticated ? "Account" : "Sign in"}
              className="flex h-9 items-center gap-1.5 rounded-full border border-[#e8e1d9] bg-[#f7f3ee] px-2.5 text-xs font-semibold text-[#24211e] transition-colors hover:border-[#302b27]"
            >
              <User className="h-4 w-4 text-[#302b27]" />
              <span className="hidden sm:inline">
                {authReady && user ? user.avatarInitials : "Sign In"}
              </span>
            </Link>

            <button
              type="button"
              onClick={openDrawer}
              aria-label="Open shopping bag"
              className="relative flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[#302b27] bg-[#302b27] px-3 text-xs font-bold text-white transition-colors hover:bg-[#7d8971]"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-[#f4efe8]" />
              <span className="font-mono">{clientMounted ? itemCount : 0}</span>
            </button>
          </div>
        </div>

        {/* Inline Search Strip */}
        {searchOpen && (
          <div className="border-t border-[#e8e1d9] bg-[#f7f3ee] px-5 py-3">
            <form
              onSubmit={handleSearchSubmit}
              className="mx-auto flex max-w-2xl items-center gap-2"
            >
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Oyinfab hoodies, shirts, caps..."
                className="h-10 flex-1 rounded-full border border-[#e2d9d0] bg-white px-4 text-sm text-[#24211e] focus:border-[#302b27] focus:outline-none"
                autoFocus
              />
              <button
                type="submit"
                className="h-10 cursor-pointer rounded-full bg-[#302b27] px-5 text-xs font-bold text-[#f4efe8] hover:bg-[#7d8971]"
              >
                Search
              </button>
            </form>
          </div>
        )}
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
