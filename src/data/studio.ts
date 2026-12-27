import type { StudioFabric, StudioGarmentOption } from "@/types";
import { PRODUCT_PHOTOS } from "@/data/products";
import { convertLegacyUsdToNgn } from "@/config/money";

const trousersPhoto = "https://images.unsplash.com/photo-1708523842501-800cd1c7505e?auto=format&fit=crop&w=1200&q=85";

const LEGACY_STUDIO_GARMENTS: StudioGarmentOption[] = [
  {
    id: "cap-apex",
    slot: "cap",
    name: "Apex Structured Cap",
    price: 38,
    silhouette: "6-Panel Curved Visor",
    image: PRODUCT_PHOTOS.capBlack,
  },
  {
    id: "cap-arctic",
    slot: "cap",
    name: "The Arctic Loom",
    price: 38,
    silhouette: "Canvas Six-Panel Cap",
    image: PRODUCT_PHOTOS.capWhite,
  },
  {
    id: "out-haori",
    slot: "outerwear",
    name: "Kintsugi Cropped Haori",
    price: 112,
    silhouette: "Wide Lapel Armor Cut",
    image: "/images/rag-rail/jacket-green-front.webp",
  },
  {
    id: "out-bomber",
    slot: "outerwear",
    name: "Samurai Flight Bomber",
    price: 135,
    silhouette: "Boxy Utility Shell",
    image: "/images/rag-rail/jacket-red-front.webp",
  },
  {
    id: "top-boxy",
    slot: "top",
    name: "Supima Heavy Tee",
    price: 40,
    silhouette: "Drop-Shoulder 310GSM",
    image: "/images/rag-rail/tee-red-front.webp",
  },
  {
    id: "top-hoodie",
    slot: "top",
    name: "Polar Fleece Hoodie",
    price: 54,
    silhouette: "Double-Lined Pullover",
    image: "/images/rag-rail/hoodie-paisley-front.webp",
  },
  {
    id: "top-shirt",
    slot: "top",
    name: "Mandarin Atelier Shirt",
    price: 68,
    silhouette: "Crisp Stand Collar",
    image: "/images/studio-white-shirt.jpg",
  },
  {
    id: "bot-pleated",
    slot: "bottom",
    name: "Pleated Samurai Trouser",
    price: 58,
    silhouette: "Wide Tailored Taper",
    image: trousersPhoto,
  },
  {
    id: "bot-cargo",
    slot: "bottom",
    name: "Articulated Tech Cargo",
    price: 74,
    silhouette: "Multi-Pocket Utility",
    image: trousersPhoto,
  },
  {
    id: "shoe-court",
    slot: "shoes",
    name: "Everyday Court Sneaker",
    price: 74,
    silhouette: "Low-Profile Court Shoe",
    image: PRODUCT_PHOTOS.sneakerWhite,
  },
  {
    id: "shoe-runner",
    slot: "shoes",
    name: "Studio Runner",
    price: 82,
    silhouette: "Cushioned Daily Runner",
    image: PRODUCT_PHOTOS.sneakerClassic,
  },
];

export const STUDIO_GARMENTS: StudioGarmentOption[] = LEGACY_STUDIO_GARMENTS.map((garment) => ({
  ...garment,
  price: convertLegacyUsdToNgn(garment.price),
}));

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
