"use client";

import { STUDIO_GARMENTS } from "@/data/studio";
import type { StudioSelectionItem } from "@/types";

interface Props {
  cap: StudioSelectionItem | null;
  outerwear: StudioSelectionItem | null;
  top: StudioSelectionItem;
  bottom: StudioSelectionItem;
  shoes: StudioSelectionItem;
}

function imageFor(item: StudioSelectionItem | null | undefined) {
  return item ? STUDIO_GARMENTS.find((option) => option.id === item.optionId)?.image : undefined;
}

function ColorTint({ item, clip }: { item: StudioSelectionItem; clip: string }) {
  return (
    <rect
      x="0"
      y="0"
      width="365"
      height="547"
      fill={item.colorHex}
      opacity=".2"
      clipPath={`url(#${clip})`}
      style={{ mixBlendMode: "multiply" }}
    />
  );
}

export function MannequinCanvas({ cap, outerwear, top, bottom, shoes }: Props) {
  const pieces = [
    { label: "Cap", item: cap },
    { label: "Outer layer", item: outerwear },
    { label: "Top", item: top },
    { label: "Trousers", item: bottom },
    { label: "Shoes", item: shoes },
  ];
  const wornItems = [cap, outerwear, top, bottom, shoes].filter(Boolean).map((item) => item!.name).join(", ");

  return (
    <section className="overflow-hidden rounded-3xl border border-[#e8e1d9] bg-white">
      <div className="flex items-center justify-between border-b border-[#e8e1d9] px-5 py-4">
        <div>
          <h2 className="text-sm font-semibold text-[#302b27]">Outfit preview</h2>
          <p className="mt-1 text-xs text-[#756d65]">Your selections are layered onto the model</p>
        </div>
        <span className="rounded-full bg-[#f1ece5] px-3 py-1 text-xs font-medium text-[#756d65]">Photo try-on</span>
      </div>

      <div className="flex justify-center bg-[#faf8f5] px-3 py-3">
        <svg viewBox="0 0 365 547" role="img" aria-label={`Nigerian woman mannequin wearing ${wornItems}`} className="h-[510px] max-w-full">
          <defs>
            <clipPath id="studio-cap-fit"><path d="M140 58 Q141 35 180 34 Q219 35 220 58 L212 68 Q180 62 148 68 Z" /></clipPath>
            <clipPath id="studio-outerwear-fit"><path d="M145 124 Q157 113 180 114 Q203 113 217 124 L244 158 L228 181 L216 167 L223 258 Q180 270 137 258 L144 167 L132 181 L116 158 Z" /></clipPath>
            <clipPath id="studio-top-fit"><path d="M149 127 Q161 118 180 119 Q199 118 213 127 L234 157 L223 174 L214 163 L220 252 Q180 262 140 252 L146 163 L137 174 L126 157 Z" /></clipPath>
            <clipPath id="studio-bottom-fit"><path d="M142 247 Q180 259 218 247 L212 311 L203 389 L194 467 L173 467 L175 382 L178 316 L171 316 L168 382 L166 467 L145 467 L155 389 L146 311 Z" /></clipPath>
            <clipPath id="studio-shoe-fit"><path d="M143 458 Q158 465 171 458 L176 486 Q166 499 143 496 Q136 493 140 485 Z M188 458 Q201 465 216 458 L221 485 Q224 493 217 496 Q194 499 184 486 Z" /></clipPath>
          </defs>

          <image href="/images/mannequin-nigerian.png" x="0" y="0" width="365" height="547" preserveAspectRatio="none" />

          {bottom && <>
            <image href={imageFor(bottom)} x="118" y="222" width="129" height="258" preserveAspectRatio="xMidYMid slice" clipPath="url(#studio-bottom-fit)" style={{ mixBlendMode: "multiply" }} />
            <ColorTint item={bottom} clip="studio-bottom-fit" />
          </>}

          {top && <>
            <image href={imageFor(top)} x="94" y="105" width="172" height="224" preserveAspectRatio="xMidYMid slice" clipPath="url(#studio-top-fit)" />
            <ColorTint item={top} clip="studio-top-fit" />
          </>}

          {outerwear && <>
            <image href={imageFor(outerwear)} x="84" y="101" width="194" height="240" preserveAspectRatio="xMidYMid slice" clipPath="url(#studio-outerwear-fit)" />
            <ColorTint item={outerwear} clip="studio-outerwear-fit" />
          </>}

          {cap && <image href={imageFor(cap)} x="131" y="27" width="98" height="52" preserveAspectRatio="xMidYMid slice" clipPath="url(#studio-cap-fit)" style={{ mixBlendMode: "multiply" }} />}
          {shoes && <image href={imageFor(shoes)} x="137" y="456" width="92" height="50" preserveAspectRatio="xMidYMid slice" clipPath="url(#studio-shoe-fit)" style={{ mixBlendMode: "multiply" }} />}
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-px border-t border-[#e8e1d9] bg-[#e8e1d9] sm:grid-cols-5">
        {pieces.map(({ label, item }) => (
          <div key={label} className="min-w-0 bg-white px-3 py-3">
            <p className="text-[10px] font-medium uppercase tracking-wider text-[#756d65]">{label}</p>
            <p className="mt-1 truncate text-xs font-semibold text-[#302b27]">{item?.name ?? "Not selected"}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
