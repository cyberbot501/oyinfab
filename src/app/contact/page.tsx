"use client";

import { useState } from "react";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <main className="mx-auto grid max-w-6xl gap-12 px-6 py-14 lg:grid-cols-[.8fr_1.2fr] lg:px-10 lg:py-20">
      <section>
        <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#bd6f4d]">We’re here to help</p>
        <h1 className="mt-4 text-4xl font-medium tracking-tight text-[#24211e] sm:text-5xl">Let’s talk.</h1>
        <p className="mt-5 max-w-md leading-7 text-[#756d65]">Questions about an order, a product, or finding the right fit? Send us a note and our team will get back to you.</p>
        <div className="mt-8 inline-flex items-center gap-3 rounded-2xl bg-[#f1ece5] p-4 text-sm text-[#302b27]"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#bd6f4d]"><Mail className="h-4 w-4"/></span><span><span className="block text-xs text-[#756d65]">Contact form</span>Send a note to our team</span></div>
        <p className="mt-5 text-xs leading-5 text-[#756d65]">For order questions, include your order number so we can help faster.</p>
      </section>
      <section className="rounded-3xl border border-[#e8e1d9] bg-white p-6 shadow-sm sm:p-9">
        {submitted ? <div className="py-12 text-center"><h2 className="text-2xl font-medium text-[#24211e]">Your email is ready</h2><p className="mt-2 text-sm text-[#756d65]">Your email app should open. Add our support email address and send your message.</p></div> : <form className="space-y-5" onSubmit={(e)=>{e.preventDefault(); const data=new FormData(e.currentTarget); const name=String(data.get("name")||""); const email=String(data.get("email")||""); const subject=String(data.get("subject")||"Store enquiry"); const message=String(data.get("message")||""); window.location.href=`mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`; setSubmitted(true);}}>
          <div className="grid gap-5 sm:grid-cols-2"><label className="text-sm font-medium text-[#302b27]">Your name<input required name="name" autoComplete="name" className="mt-2 h-11 w-full rounded-xl border border-[#e2d9d0] bg-[#faf8f5] px-3 text-sm outline-none focus:border-[#bd6f4d]"/></label><label className="text-sm font-medium text-[#302b27]">Email address<input required type="email" name="email" autoComplete="email" className="mt-2 h-11 w-full rounded-xl border border-[#e2d9d0] bg-[#faf8f5] px-3 text-sm outline-none focus:border-[#bd6f4d]"/></label></div>
          <label className="block text-sm font-medium text-[#302b27]">Subject<input required name="subject" className="mt-2 h-11 w-full rounded-xl border border-[#e2d9d0] bg-[#faf8f5] px-3 text-sm outline-none focus:border-[#bd6f4d]"/></label>
          <label className="block text-sm font-medium text-[#302b27]">Message<textarea required name="message" rows={6} className="mt-2 w-full resize-y rounded-xl border border-[#e2d9d0] bg-[#faf8f5] p-3 text-sm outline-none focus:border-[#bd6f4d]"/></label>
          <Button type="submit" size="lg">Send a message <ArrowRight className="h-4 w-4"/></Button>
        </form>}
      </section>
    </main>
  );
}
