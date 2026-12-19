import type { StudioFabric, StudioGarmentOption } from "@/types";

export const STUDIO_GARMENTS: StudioGarmentOption[] = [
  {
    id: "cap-apex",
    slot: "cap",
    name: "Apex Structured Cap",
    price: 38,
    silhouette: "6-Panel Curved Visor",
  },
  {
    id: "cap-arctic",
    slot: "cap",
    name: "The Arctic Loom",
    price: 38,
    silhouette: "Canvas Six-Panel Cap",
  },
  {
    id: "out-haori",
    slot: "outerwear",
    name: "Kintsugi Cropped Haori",
    price: 112,
    silhouette: "Wide Lapel Armor Cut",
  },
  {
    id: "out-bomber",
    slot: "outerwear",
    name: "Samurai Flight Bomber",
    price: 135,
    silhouette: "Boxy Utility Shell",
  },
  {
    id: "top-boxy",
    slot: "top",
    name: "Supima Heavy Tee",
    price: 40,
    silhouette: "Drop-Shoulder 310GSM",
  },
  {
    id: "top-hoodie",
    slot: "top",
    name: "Polar Fleece Hoodie",
    price: 54,
    silhouette: "Double-Lined Pullover",
  },
  {
    id: "top-shirt",
    slot: "top",
    name: "Mandarin Atelier Shirt",
    price: 68,
    silhouette: "Crisp Stand Collar",
  },
  {
    id: "bot-pleated",
    slot: "bottom",
    name: "Pleated Samurai Trouser",
    price: 58,
    silhouette: "Wide Tailored Taper",
  },
  {
    id: "bot-cargo",
    slot: "bottom",
    name: "Articulated Tech Cargo",
    price: 74,
    silhouette: "Multi-Pocket Utility",
  },
];

export const STUDIO_SWATCHES = [
  { name: "Porcelain White", hex: "#ffffff" },
  { name: "Espresso", hex: "#302b27" },
  { name: "Sage", hex: "#7d8971" },
  { name: "Charcoal", hex: "#24211e" },
  { name: "Terracotta", hex: "#bd6f4d" },
] as const;

export const STUDIO_FABRICS: StudioFabric[] = [
  "Japanese Twill",
  "540GSM Terry",
  "3L Ripstop",
  "Mercerized Cotton",
];
