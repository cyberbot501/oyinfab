import { CategoryShowcase } from "@/components/home/CategoryShowcase";
import { HeroPlaceholder } from "@/components/home/HeroPlaceholder";
import { SeasonDropBanner } from "@/components/home/SeasonDropBanner";
import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";

const testimonials = [
  { quote: "The hoodie is soft, warm, and has become my first choice on slow mornings and busy days alike.", name: "Amara O.", item: "Polar Fleece Hoodie" },
  { quote: "Easy to wear and easy to style. I’ve worn this shirt to work and out on the weekend.", name: "Tobi A.", item: "Mandarin Atelier Shirt" },
  { quote: "The fit feels relaxed without looking oversized. I’m already planning what to pair it with next.", name: "David K.", item: "Supima Heavy Tee" },
];

export default function HomePage() {
  return (
    <>
      <HeroPlaceholder />
      <SeasonDropBanner />
      <CategoryShowcase />
      <section className="bg-[#eee8df] px-6 py-16 sm:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-[.2em] text-[#bd6f4d]">Customer stories</p><h2 className="mt-3 text-3xl font-medium tracking-tight text-[#24211e] sm:text-4xl">Worn and loved.</h2><p className="mt-3 max-w-xl text-sm leading-6 text-[#756d65]">Notes on the pieces people reach for, wear often, and make their own.</p></div><Link href="/shop" className="inline-flex items-center gap-2 text-sm font-medium text-[#302b27] underline underline-offset-4">Find your favorite <ArrowRight className="h-4 w-4"/></Link></div>
          <div className="mt-9 grid gap-4 md:grid-cols-3">{testimonials.map((review)=><figure key={review.name} className="flex min-h-56 flex-col rounded-2xl bg-[#faf8f5] p-6 sm:p-7"><Quote className="h-5 w-5 text-[#bd6f4d]"/><blockquote className="mt-5 flex-1 text-base leading-7 text-[#302b27]">“{review.quote}”</blockquote><figcaption className="mt-6 border-t border-[#e8e1d9] pt-4"><span className="block text-sm font-semibold text-[#24211e]">{review.name}</span><span className="mt-1 block text-xs text-[#756d65]">{review.item}</span></figcaption></figure>)}</div>
          <p className="mt-4 text-xs text-[#756d65]">Sample testimonial content. Replace with verified customer feedback before publishing.</p>
        </div>
      </section>
    </>
  );
}
