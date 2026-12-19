"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/hooks/useAuth";
import { registerSchema } from "@/lib/validations/auth";

export function RegisterForm() {
  const router = useRouter();
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const parsed = registerSchema.safeParse({ name, email, password });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check your details");
      return;
    }

    setSubmitting(true);
    try {
      await register(parsed.data);
      router.push("/account");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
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
          Full Name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Oyinade Balogun"
          className="h-11 w-full rounded-xl border border-[#e2d9d0] bg-[#f7f3ee] px-3.5 text-sm text-[#24211e] focus:border-[#302b27] focus:bg-white focus:outline-none"
          required
        />
      </div>

      <div>
        <label className="mb-1.5 block font-mono text-[11px] font-bold tracking-wider text-[#302b27] uppercase">
          Email Address
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@domain.com"
          className="h-11 w-full rounded-xl border border-[#e2d9d0] bg-[#f7f3ee] px-3.5 text-sm text-[#24211e] focus:border-[#302b27] focus:bg-white focus:outline-none"
          required
        />
      </div>

      <div>
        <label className="mb-1.5 block font-mono text-[11px] font-bold tracking-wider text-[#302b27] uppercase">
          Password
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Minimum 6 characters"
          className="h-11 w-full rounded-xl border border-[#e2d9d0] bg-[#f7f3ee] px-3.5 text-sm text-[#24211e] focus:border-[#302b27] focus:bg-white focus:outline-none"
          required
        />
      </div>

      <Button type="submit" disabled={submitting} className="w-full">
        {submitting ? "Creating account..." : "Create Account"}
      </Button>
    </form>
  );
}
