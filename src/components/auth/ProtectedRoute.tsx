"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/hooks/useAuth";
import type { UserRole } from "@/types";

interface ProtectedRouteProps {
  requiredRole?: UserRole;
  children: ReactNode;
}

export function ProtectedRoute({
  requiredRole,
  children,
}: ProtectedRouteProps) {
  const { user, isLoading, isAuthenticated } = useAuth();

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-white">
        <p className="font-mono text-xs font-bold tracking-[0.2em] text-[#302b27] uppercase">
          Verifying access...
        </p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-[65vh] items-center justify-center bg-white px-6">
        <div className="max-w-md rounded-3xl border border-[#dce4f2] bg-[#f7f3ee] p-8 text-center">
          <ShieldAlert className="mx-auto h-10 w-10 text-[#302b27]" />
          <h2 className="mt-4 font-heading text-xl font-extrabold text-[#24211e]">
            Sign in required
          </h2>
          <p className="mt-2 text-sm text-[#756d65]">
            Please sign in to access your Oyinfab profile, wallet, or
            protected routes.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link href="/login">
              <Button>Go to Sign In</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (requiredRole && user?.role !== requiredRole) {
    return (
      <div className="flex min-h-[65vh] items-center justify-center bg-white px-6">
        <div className="max-w-md rounded-3xl border border-[#bd6f4d] bg-[#f7f3ee] p-8 text-center">
          <ShieldAlert className="mx-auto h-10 w-10 text-[#bd6f4d]" />
          <h2 className="mt-4 font-heading text-xl font-extrabold text-[#24211e]">
            Admin Role Required
          </h2>
          <p className="mt-2 text-sm text-[#756d65]">
            This workspace is restricted to administrators. Sign in with the
            Admin demo account (`admin@oyinfabs.com`) to manage Oyinfab.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link href="/login">
              <Button variant="gold">Switch Account</Button>
            </Link>
            <Link href="/">
              <Button variant="outline">Back to Store</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
