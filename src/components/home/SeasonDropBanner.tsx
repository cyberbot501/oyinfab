"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Button } from "@/components/ui/Button";

const SLIDES = [
  {
    eyebrow: "NEW THIS SEASON",
    headline: "A fresh layer for cooler days",
    copy: "Meet the easy pieces you’ll reach for again and again.",
    ctaHref: "/collections",
    image: "/images/hoodie-white.jpg",
  },
  {
    eyebrow: "JUST ARRIVED",
    headline: "Comfort, considered",
    copy: "Soft layers and everyday favorites, made easy to wear.",
    ctaHref: "/shop",
    image: "/images/pexels-shirt-blue.jpg",
  },
  {
    eyebrow: "MAKE IT YOURS",
    headline: "Find your own combination",
    copy: "Choose your colors and put together a look that feels like you.",
    ctaHref: "/studio",
    image: "/images/outerwear-show.jpg",
  },
];

export function SeasonDropBanner() {
  const [activeSlide, setActiveSlide] = useState(0);
  const slide = SLIDES[activeSlide];

  return (
    <section className="mx-auto max-w-7xl border-x-[10px] border-[#bd6f4d] bg-neutral-500 px-6 py-8 lg:px-10">
      <div className="relative overflow-hidden bg-neutral-500 px-7 py-8 text-white sm:px-12 sm:py-10">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="text-xs font-medium tracking-[0.18em] text-white">
              {slide.eyebrow}
            </p>
            <h2 className="mt-2 max-w-xl font-heading text-3xl font-medium leading-tight tracking-tight text-white sm:text-4xl">
              {slide.headline}
            </h2>
            <p className="mt-2 text-sm text-white/75 sm:text-base">
              {slide.copy}
            </p>
            <div className="mt-5">
              <Link href={slide.ctaHref}>
                <Button variant="gold" size="sm">
                  Shop Now
                </Button>
              </Link>
            </div>
          </div>

          <div className="flex justify-center md:col-span-5 md:justify-end">
            <motion.div
              key={activeSlide}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <img src={slide.image} alt="Featured winter collection" className="h-44 w-64 object-contain sm:h-48 sm:w-80" />
            </motion.div>
          </div>
        </div>

        {/* Carousel Indicator Dots */}
        <div className="mt-4 flex items-center justify-center gap-2">
          {SLIDES.map((item, idx) => (
            <button
              key={item.eyebrow}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`View slide ${idx + 1}`}
              className={`h-2 cursor-pointer rounded-full transition-all ${
                idx === activeSlide
                  ? "w-7 bg-[#302b27]"
                  : "w-2 bg-[#d9d0c7] hover:bg-[#bd6f4d]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
