"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/hooks/useAuth";
import { loginSchema } from "@/lib/validations/auth";

export function LoginForm() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Invalid credentials");
      return;
    }

    setSubmitting(true);
    try {
      const signedIn = await login(parsed.data);
      router.push(signedIn.role === "admin" ? "/admin" : "/account");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
          {error}
        </div>
      )}

      <div>
        <label className="mb-1.5 block font-mono text-[11px] font-bold tracking-wider text-[#302b27] uppercase">
          Email Address
        </label>
        <input
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-11 w-full rounded-xl border border-[#e2d9d0] bg-[#f7f3ee] px-3.5 text-sm text-[#24211e] focus:border-[#302b27] focus:bg-white focus:outline-none"
          required
        />
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <label className="font-mono text-[11px] font-bold tracking-wider text-[#302b27] uppercase">
            Password
          </label>
          <Link
            href="/forgot-password"
            className="text-xs font-medium text-[#514840] hover:underline"
          >
            Forgot password?
          </Link>
        </div>
        <input
          type="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="h-11 w-full rounded-xl border border-[#e2d9d0] bg-[#f7f3ee] px-3.5 text-sm text-[#24211e] focus:border-[#302b27] focus:bg-white focus:outline-none"
          required
        />
      </div>

      <Button type="submit" disabled={submitting} className="w-full">
        {submitting ? "Signing in..." : "Sign In"}
      </Button>

    </form>
  );
}
