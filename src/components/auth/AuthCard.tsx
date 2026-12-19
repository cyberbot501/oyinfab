import type { ReactNode } from "react";
import Link from "next/link";

interface AuthCardProps {
  title: string;
  subtitle: string;
  footerText: string;
  footerLinkLabel: string;
  footerLinkHref: string;
  children: ReactNode;
}

export function AuthCard({
  title,
  subtitle,
  footerText,
  footerLinkLabel,
  footerLinkHref,
  children,
}: AuthCardProps) {
  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center bg-[#faf8f5] px-4 py-10 sm:px-8">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[28px] border border-[#e8e1d9] bg-white shadow-[0_24px_70px_rgba(44,36,29,0.08)] lg:grid-cols-2">
        <div className="relative hidden min-h-[620px] bg-[#eee8df] lg:block">
          <img src="/images/outerwear-show.jpg" alt="A look from the Oyinfab collection" className="absolute inset-0 h-full w-full object-cover"/>
          <div className="absolute inset-0 bg-gradient-to-t from-[#24211e]/75 via-transparent to-transparent"/>
          <div className="absolute right-8 bottom-9 left-8 text-white"><p className="text-xs font-semibold uppercase tracking-[.2em] text-white/75">OYINFAB</p><p className="mt-3 max-w-sm text-3xl font-medium leading-tight">Everyday pieces, made to feel like yours.</p></div>
        </div>
        <div className="flex items-center px-7 py-10 sm:px-12 lg:px-14">
          <div className="w-full">
            <Link href="/" className="mb-9 inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-[#302b27]"><span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#302b27] text-sm font-bold tracking-[0.08em] text-white">OF</span> Oyinfab</Link>
            <h1 className="text-3xl font-medium tracking-tight text-[#24211e]">{title}</h1>
            <p className="mt-2 text-sm leading-6 text-[#756d65]">{subtitle}</p>
            <div className="mt-8">{children}</div>
            <p className="mt-7 text-center text-sm text-[#756d65]">{footerText}{" "}<Link href={footerLinkHref} className="font-semibold text-[#8b4a33] underline-offset-4 hover:underline">{footerLinkLabel}</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
}
