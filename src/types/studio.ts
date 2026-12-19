export type StudioSlot = "cap" | "outerwear" | "top" | "bottom" | "shoes";

export type StudioFabric =
  | "Japanese Twill"
  | "540GSM Terry"
  | "3L Ripstop"
  | "Mercerized Cotton";

export interface StudioGarmentOption {
  id: string;
  slot: StudioSlot;
  name: string;
  price: number;
  silhouette: string;
  image: string;
}

export interface StudioSelectionItem {
  optionId: string;
  name: string;
  colorHex: string;
  colorName: string;
  fabric: StudioFabric;
  price: number;
}

export interface StudioOutfit {
  id: string;
  name: string;
  cap: StudioSelectionItem | null;
  outerwear: StudioSelectionItem | null;
  top: StudioSelectionItem;
  bottom: StudioSelectionItem;
  shoes?: StudioSelectionItem;
  totalPrice: number;
  createdAt: string;
  notes?: string;
}
