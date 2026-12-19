import type { GarmentType } from "@/types";

interface GarmentVisualProps {
  type: GarmentType | string;
  colorHex: string;
  accentHex?: string;
  className?: string;
}

export function GarmentVisual({
  type,
  colorHex,
  accentHex = "#bd6f4d",
  className = "h-36 w-36",
}: GarmentVisualProps) {
  const isWhite = colorHex.toLowerCase() === "#ffffff";
  const stroke = isWhite ? "#302b27" : "#ffffff";

  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      aria-hidden="true"
    >
      {type === "hoodie" && (
        <g>
          <path
            d="M66 44 L30 66 L40 128 L64 122 L64 170 L136 170 L136 122 L160 128 L170 66 L134 44 C128 24 72 24 66 44 Z"
            fill={colorHex}
            stroke={stroke}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M78 44 C88 62 112 62 122 44 C114 26 86 26 78 44 Z"
            fill={isWhite ? "#e8eef8" : "#081738"}
            stroke={accentHex}
            strokeWidth="2.5"
          />
          <line x1="94" y1="58" x2="94" y2="86" stroke={accentHex} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="106" y1="58" x2="106" y2="86" stroke={accentHex} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M78 126 L122 126 L128 154 L72 154 Z" fill="none" stroke={stroke} strokeOpacity="0.45" strokeWidth="2" />
        </g>
      )}

      {(type === "shirt" || type === "jacket") && (
        <g>
          <path
            d="M62 38 L24 62 L36 120 L62 110 L62 170 L138 170 L138 110 L164 120 L176 62 L138 38 L118 28 L100 50 L82 28 Z"
            fill={colorHex}
            stroke={stroke}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M82 28 L100 66 L118 28 M100 66 L100 170" fill="none" stroke={accentHex} strokeWidth="3.5" />
          <rect x="110" y="76" width="20" height="22" rx="2" fill={accentHex} fillOpacity="0.85" />
        </g>
      )}

      {type === "tshirt" && (
        <g>
          <path
            d="M66 36 L24 58 L38 96 L62 88 L62 168 L138 168 L138 88 L162 96 L176 58 L134 36 L116 30 C108 44 92 44 84 30 Z"
            fill={colorHex}
            stroke={stroke}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M84 30 C92 45 108 45 116 30" fill="none" stroke={accentHex} strokeWidth="3.5" />
          <polygon points="100,66 118,86 100,106 82,86" fill="none" stroke={accentHex} strokeWidth="3" />
        </g>
      )}

      {type === "cap" && (
        <g>
          <path
            d="M44 122 C44 68 156 68 156 122 Z"
            fill={colorHex}
            stroke={stroke}
            strokeWidth="3"
          />
          <path
            d="M40 122 C74 114 140 118 180 134 C150 146 84 140 40 122 Z"
            fill={accentHex}
            stroke={stroke}
            strokeWidth="2.5"
          />
          <polygon points="100,86 110,96 100,106 90,96" fill={accentHex} stroke={stroke} strokeWidth="2" />
        </g>
      )}

      {type === "dress" && (
        <g>
          <path
            d="M76 32 L124 32 L118 78 L146 172 L54 172 L82 78 Z"
            fill={colorHex}
            stroke={stroke}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <rect x="78" y="76" width="44" height="8" fill={accentHex} />
          <path d="M82 32 L100 60 L118 32" fill="none" stroke={accentHex} strokeWidth="3" />
        </g>
      )}

      {type === "cargo" && (
        <g>
          <path
            d="M66 30 L134 30 L144 174 L108 174 L100 92 L92 174 L56 174 Z"
            fill={colorHex}
            stroke={stroke}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <rect x="66" y="30" width="68" height="10" fill={accentHex} />
          <rect x="58" y="90" width="22" height="30" rx="2" fill={accentHex} fillOpacity="0.8" />
          <rect x="120" y="90" width="22" height="30" rx="2" fill={accentHex} fillOpacity="0.8" />
        </g>
      )}
    </svg>
  );
}
