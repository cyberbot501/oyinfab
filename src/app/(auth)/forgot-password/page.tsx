"use client";

import { useState } from "react";
import { AuthCard } from "@/components/auth/AuthCard";
import { Button } from "@/components/ui/Button";
import { forgotPasswordSchema } from "@/lib/validations/auth";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const parsed = forgotPasswordSchema.safeParse({ email });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Enter a valid email");
      return;
    }
    setMessage(
      `Reset instructions have been dispatched to ${parsed.data.email} (mock preview).`
    );
  }

  return (
    <AuthCard
      title="Reset Password"
      subtitle="Enter your member email to receive a secure recovery link."
      footerText="Remembered your password?"
      footerLinkLabel="Back to Sign In"
      footerLinkHref="/login"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
            {error}
          </div>
        )}
        {message && (
          <div className="rounded-xl border border-[#bd6f4d] bg-[#f7f3ee] p-3 text-xs font-medium text-[#302b27]">
            {message}
          </div>
        )}
        <div>
          <label className="mb-1.5 block font-mono text-[11px] font-bold tracking-wider text-[#302b27] uppercase">
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@domain.com"
            className="h-11 w-full rounded-xl border border-[#e2d9d0] bg-[#f7f3ee] px-3.5 text-sm"
            required
          />
        </div>
        <Button type="submit" className="w-full">
          Send Recovery Link
        </Button>
      </form>
    </AuthCard>
  );
}
