import Link from "next/link";
import { ArrowRight, Heart, Layers3, MoveRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

const values = [
  { icon: Heart, number: "01", title: "Comfort comes first", body: "Clothes should feel as good at the end of the day as they did when you put them on. We look for relaxed shapes, soft layers, and details that make getting dressed feel easy." },
  { icon: Layers3, number: "02", title: "Made to work together", body: "A good wardrobe is built from pieces you can reach for without overthinking. Our colors and silhouettes are chosen to make mixing and matching feel natural." },
  { icon: MoveRight, number: "03", title: "Room to make it yours", body: "Your style is personal. Choose the pieces, colors, and combinations that feel like you, then wear them in your own way." },
];

export default function AboutPage() {
  return <main className="bg-[#faf8f5]">
    <section className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-12 sm:px-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16 lg:py-20">
      <div className="order-2 lg:order-1">
        <p className="text-xs font-semibold uppercase tracking-[.22em] text-[#bd6f4d]">A little about us</p>
        <h1 className="mt-5 max-w-xl text-5xl font-medium leading-[1.04] tracking-[-.045em] text-[#24211e] sm:text-6xl">Getting dressed should feel like you.</h1>
        <p className="mt-6 max-w-lg text-base leading-7 text-[#756d65]">Oyinfab is for the everyday: the first layer you reach for, the jacket you take along, the pieces that move easily from one part of your day to the next.</p>
        <p className="mt-4 max-w-lg text-base leading-7 text-[#756d65]">We believe good style doesn’t need to be complicated. Start with comfort, choose what feels right, and make it your own.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Link href="/shop"><Button size="lg">Find your next favorite <ArrowRight className="h-4 w-4"/></Button></Link><Link href="/contact" className="inline-flex h-12 items-center px-4 text-sm font-medium text-[#302b27] underline underline-offset-4">Get in touch</Link></div>
      </div>
      <div className="order-1 grid h-[360px] grid-cols-[1.1fr_.9fr] gap-3 sm:h-[480px] lg:order-2">
        <img src="/images/outerwear-show.jpg" alt="A look from the Oyinfab collection" className="h-full w-full rounded-2xl object-cover"/>
        <div className="grid grid-rows-2 gap-3"><img src="/images/studio-white-shirt.jpg" alt="A clean everyday shirt" className="h-full w-full rounded-2xl object-cover"/><img src="/images/hoodie-black.jpg" alt="A comfortable dark hoodie" className="h-full w-full rounded-2xl object-cover"/></div>
      </div>
    </section>

    <section className="bg-[#eee8df] px-6 py-16 sm:px-10 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl"><p className="text-xs font-semibold uppercase tracking-[.22em] text-[#bd6f4d]">What guides us</p><h2 className="mt-4 text-3xl font-medium tracking-tight text-[#24211e] sm:text-4xl">Less fuss. More feeling good.</h2><p className="mt-4 text-sm leading-6 text-[#756d65]">A few simple ideas shape what we make and how we want you to wear it.</p></div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">{values.map(({icon:Icon,number,title,body})=><article key={number} className="rounded-2xl bg-[#faf8f5] p-6 sm:p-8"><div className="flex items-center justify-between"><span className="text-xs font-semibold tracking-widest text-[#bd6f4d]">{number}</span><Icon className="h-5 w-5 text-[#7d8971]"/></div><h3 className="mt-9 text-xl font-medium text-[#24211e]">{title}</h3><p className="mt-3 text-sm leading-6 text-[#756d65]">{body}</p></article>)}</div>
      </div>
    </section>

    <section className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-16 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:py-20">
      <div className="overflow-hidden rounded-2xl bg-[#eee8df]"><img src="/images/collection-rack.jpg" alt="Clothing ready to become part of your wardrobe" className="h-[300px] w-full object-cover sm:h-[400px]"/></div>
      <div><p className="text-xs font-semibold uppercase tracking-[.22em] text-[#bd6f4d]">Your wardrobe, your way</p><h2 className="mt-4 text-3xl font-medium leading-tight tracking-tight text-[#24211e] sm:text-4xl">Pick a piece. Build a look. Make it yours.</h2><p className="mt-5 max-w-lg text-sm leading-6 text-[#756d65]">Browse the collection for something new, or head to the studio to play with colors and combinations. However you find your look, we’re glad you’re here.</p><div className="mt-7 flex flex-wrap gap-3"><Link href="/collections"><Button>Browse collections</Button></Link><Link href="/studio"><Button variant="outline">Try the studio</Button></Link></div></div>
    </section>
    <div className="border-t border-[#e8e1d9] bg-white px-6 py-5 text-center text-sm text-[#756d65]">Questions? <Link href="/contact" className="font-medium text-[#8b4a33] underline underline-offset-4">We’d love to hear from you.</Link></div>
  </main>;
}
