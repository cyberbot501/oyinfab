"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

const garments = [
  { name: "Paisley fleece hoodie", image: "hoodie-paisley" },
  { name: "Faith print tank", image: "tank-black" },
  { name: "Spirit of the forest tee", image: "tee-red" },
  { name: "Tapestry biker jacket", image: "jacket-green" },
  { name: "Studded suede jacket", image: "jacket-red" },
];

const garmentMotion = (index: number): CSSProperties & { "--drop-delay": string; "--sway-delay": string } => ({
  "--drop-delay": `${index * 110}ms`,
  "--sway-delay": `${1.1 + index * 0.13}s`,
});

export function HeroPlaceholder() {
  const [activeGarment, setActiveGarment] = useState<number | null>(null);

  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <div className="home-hero-copy">
        <p className="home-hero-eyebrow"><span /> OYINFAB · MADE FOR YOUR EVERYDAY</p>
        <h1 id="home-hero-title">Wear what feels<br className="hidden sm:block" /> like <em>you.</em></h1>
        <p className="home-hero-description">Thoughtful pieces, easy layers, and room to make every look your own.</p>
        <div className="home-hero-actions">
          <Link href="/shop" className="home-hero-button">Explore the collection <ArrowRight size={16} /></Link>
          <Link href="/studio" className="home-hero-secondary">Style a look <ArrowRight size={15} /></Link>
        </div>
      </div>

      <div className="home-rail-scene" aria-label="Moving clothing collection">
        <div className="home-rail-bar" aria-hidden="true" />
        <div className="home-rail-items" role="list" aria-label="Clothing on the rail">
          {garments.map((garment, index) => (
            <button
              className={`home-rack-item${activeGarment === index ? " is-active" : ""}`}
              key={garment.image}
              type="button"
              role="listitem"
              aria-label={`Preview ${garment.name}`}
              aria-pressed={activeGarment === index}
              style={garmentMotion(index)}
              onPointerEnter={(event) => { if (event.pointerType === "mouse") setActiveGarment(index); }}
              onPointerLeave={(event) => { if (event.pointerType === "mouse") setActiveGarment(null); }}
              onFocus={() => setActiveGarment(index)}
              onBlur={() => setActiveGarment(null)}
              onClick={() => setActiveGarment(index)}
            >
              <span className="hero-garment-drop" aria-hidden="true">
                <span className="hero-garment-swing">
                  <span className="hero-garment-flip">
                    <span className="hero-garment-face hero-garment-side">
                      <img src={`/images/rag-rail/${garment.image}-side.webp`} alt="" />
                    </span>
                    <span className="hero-garment-face hero-garment-front">
                      <img src={`/images/rag-rail/${garment.image}-front.webp`} alt="" />
                    </span>
                  </span>
                </span>
              </span>
            </button>
          ))}
        </div>
        <span className="home-rail-hint">Move over a piece to see the front</span>
      </div>
    </section>
  );
}
