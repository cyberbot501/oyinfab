import type { Collection, User } from "@/types";
import { convertLegacyUsdToNgn } from "@/config/money";

const LEGACY_USERS: User[] = [
  {
    id: "usr-admin-01",
    name: "Oyinade Balogun",
    email: "admin@oyinfabs.com",
    role: "admin",
    avatarInitials: "OB",
    joinedAt: "2026-01-14T10:00:00Z",
    walletBalance: 2450,
  },
  {
    id: "usr-cust-01",
    name: "Antonio Mercer",
    email: "customer@oyinfabs.com",
    role: "customer",
    avatarInitials: "AM",
    joinedAt: "2026-03-04T15:30:00Z",
    walletBalance: 540,
  },
  {
    id: "usr-cust-02",
    name: "Sora Takahashi",
    email: "sora@studio.jp",
    role: "customer",
    avatarInitials: "ST",
    joinedAt: "2026-05-19T09:12:00Z",
    walletBalance: 320,
  },
];

export const INITIAL_USERS: User[] = LEGACY_USERS.map((user) => ({
  ...user,
  walletBalance: convertLegacyUsdToNgn(user.walletBalance),
}));

export const EDITORIAL_COLLECTIONS: Collection[] = [
  {
    id: "col-01",
    slug: "winter-gold",
    title: "Winter Gold Drop",
    season: "AW 2026 // DROP 01",
    description:
      "540GSM thermal fleece, brushed gold hardware, and crisp porcelain white layering pieces.",
    accentHex: "#bd6f4d",
    displayOrder: 1,
    active: true,
  },
  {
    id: "col-02",
    slug: "cobalt-motion",
    title: "Cobalt Motion",
    season: "CAPSULE 02 // PERFORMANCE",
    description:
      "Deep Samurai Blue silhouettes crafted for high-mobility city living and clean graphic contrast.",
    accentHex: "#514840",
    displayOrder: 2,
    active: true,
  },
  {
    id: "col-03",
    slug: "porcelain-atelier",
    title: "Porcelain Atelier",
    season: "CORE ARCHIVE",
    description:
      "Minimalist crisp white shirts, Supima tees, and draped tailoring trimmed in obsidian & gold.",
    accentHex: "#302b27",
    displayOrder: 3,
    active: true,
  },
  {
    id: "col-04",
    slug: "corporate-wear",
    title: "Corporate Wear",
    season: "THE WORKDAY EDIT",
    description:
      "Polished shirts and considered tailoring for office days, client meetings, and everything after.",
    accentHex: "#756d65",
    displayOrder: 4,
    active: true,
  },
];
