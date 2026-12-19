"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, LogOut } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/hooks/useAuth";

export function AdminTopbar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const segments = pathname.split("/").filter(Boolean);

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e8e1d9] bg-white px-6 py-4">
      <div className="flex items-center gap-2 font-mono text-xs text-[#756d65]">
        {segments.map((seg, idx) => (
          <span key={`${seg}-${idx}`} className="flex items-center gap-2">
            {idx > 0 && <span>/</span>}
            <span
              className={
                idx === segments.length - 1
                  ? "font-bold text-[#302b27] uppercase"
                  : "uppercase"
              }
            >
              {seg}
            </span>
          </span>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <Link href="/">
          <Button variant="outline" size="xs">
            <ExternalLink className="h-3.5 w-3.5" />
            Storefront
          </Button>
        </Link>

        {user && (
          <Badge tone="gold">
            {user.avatarInitials} • {user.role.toUpperCase()}
          </Badge>
        )}

        <Button
          type="button"
          variant="ghost"
          size="xs"
          onClick={() => void logout()}
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign Out
        </Button>
      </div>
    </header>
  );
}
