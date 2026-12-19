"use client";

import type { StudioSelectionItem } from "@/types";

interface Props { cap: StudioSelectionItem | null; outerwear: StudioSelectionItem | null; top: StudioSelectionItem; bottom: StudioSelectionItem; }

function TopDrawing({ item, kind, layer = 0 }: { item: StudioSelectionItem; kind: string; layer?: number }) {
  const hoodie = kind.includes("hoodie");
  const shirt = kind.includes("shirt") || kind.includes("haori");
  const y = layer ? 3 : 0;
  return <g transform={`translate(0 ${y})`}>
    {hoodie && <path d="M151 129 Q149 108 180 107 Q210 109 208 130 L198 143 L161 143 Z" fill={item.colorHex} stroke="#302b27" strokeOpacity=".35" strokeWidth="2"/>}
    <path d="M145 126 Q159 118 180 120 Q202 118 218 127 L240 155 L227 171 L215 163 L222 250 Q180 264 139 250 L146 163 L133 171 L120 154 Z" fill={item.colorHex} stroke="#302b27" strokeOpacity=".48" strokeWidth="2.5" strokeLinejoin="round"/>
    <path d="M145 126 Q137 149 132 164 L120 154 L133 132 Z M218 127 Q226 149 232 164 L240 155 L228 132 Z" fill={item.colorHex} stroke="#302b27" strokeOpacity=".35" strokeWidth="2"/>
    {shirt && <path d="M163 122 L180 143 L197 122 L192 151 L180 145 L168 151 Z" fill={item.colorHex} stroke="#302b27" strokeOpacity=".45" strokeWidth="1.5"/>}
    <path d="M180 145 L180 250" stroke="#ffffff" strokeOpacity=".36" strokeWidth="1.5"/>
    {hoodie && <g fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1.5"><path d="M169 145 L171 167 M190 145 L188 167"/><path d="M160 215 Q180 209 200 215 L197 234 Q180 230 163 234 Z"/></g>}
    {shirt && <g fill="none" stroke="#fff" strokeOpacity=".65" strokeWidth="1"><path d="M149 166 L162 163 L162 182 L148 184 Z M198 163 L211 166 L212 184 L198 182 Z"/>{[161,179,197,215,233].map(cy=><circle key={cy} cx="180" cy={cy} r="1.6" fill="#fff" stroke="none"/>)}</g>}
    {!hoodie && !shirt && <path d="M154 216 Q180 212 206 216" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1.2"/>}
    <path d="M139 249 Q180 259 222 249" fill="none" stroke="#302b27" strokeOpacity=".4" strokeWidth="2"/>
  </g>;
}

function BottomDrawing({ item, cargo }: { item: StudioSelectionItem; cargo: boolean }) {
  return <g>
    <path d="M143 244 Q180 254 217 244 L212 307 L203 387 L193 466 L174 466 L175 382 L178 318 L171 318 L168 382 L166 466 L147 466 L155 387 L145 307 Z" fill={item.colorHex} stroke="#302b27" strokeOpacity=".55" strokeWidth="2.5" strokeLinejoin="round"/>
    <path d="M145 258 Q180 266 215 258 M180 267 L180 315" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1.5"/>
    {cargo && <g fill="none" stroke="#fff" strokeOpacity=".65" strokeWidth="1.3"><path d="M148 305 L165 308 L163 330 L147 327 Z M195 308 L211 305 L213 327 L197 330 Z"/><path d="M149 331 L162 333 M198 333 L211 331"/></g>}
    {!cargo && <g fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="1"><path d="M153 280 L162 300 M162 277 L170 300 M190 300 L198 277 M200 300 L208 280"/></g>}
    <path d="M155 386 L170 389 M190 389 L205 386 M148 463 Q157 468 168 463 M175 463 Q185 468 194 463" fill="none" stroke="#302b27" strokeOpacity=".55" strokeWidth="2"/>
  </g>;
}

export function MannequinCanvas({ cap, outerwear, top, bottom }: Props) {
  const pieces = [{ label: "Cap", item: cap }, { label: "Outer layer", item: outerwear }, { label: "Top", item: top }, { label: "Trousers", item: bottom }];
  return <section className="overflow-hidden rounded-3xl border border-[#e8e1d9] bg-white">
    <div className="flex items-center justify-between border-b border-[#e8e1d9] px-5 py-4"><div><h2 className="text-sm font-semibold text-[#302b27]">Outfit preview</h2><p className="mt-1 text-xs text-[#756d65]">Your selected pieces, shown on the model</p></div><span className="rounded-full bg-[#f1ece5] px-3 py-1 text-xs font-medium text-[#756d65]">2D</span></div>
    <div className="flex justify-center bg-[#faf8f5] px-3 py-3">
      <svg viewBox="0 0 365 547" role="img" aria-label="Selected outfit shown on a Nigerian woman mannequin" className="h-[510px] max-w-full">
        <image href="/images/mannequin-nigerian.png" x="0" y="0" width="365" height="547" preserveAspectRatio="none"/>
      </svg>
    </div>
    <div className="grid grid-cols-2 gap-px border-t border-[#e8e1d9] bg-[#e8e1d9] sm:grid-cols-4">{pieces.map(({label,item})=><div key={label} className="min-w-0 bg-white px-3 py-3"><p className="text-[10px] font-medium uppercase tracking-wider text-[#756d65]">{label}</p><p className="mt-1 truncate text-xs font-semibold text-[#302b27]">{item?.name??"Not selected"}</p></div>)}</div>
  </section>;
}
