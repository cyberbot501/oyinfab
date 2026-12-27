export const CURRENCY = "NGN" as const;
export const LOCALE = "en-NG" as const;

// Existing sample prices were in USD. This one-time catalog conversion uses
// the rounded reference rate so the demo catalog has realistic NGN amounts.
export const LEGACY_USD_TO_NGN = 1400;

export function convertLegacyUsdToNgn(amount: number): number {
  return Math.round(amount * LEGACY_USD_TO_NGN);
}

export const FREE_SHIPPING_THRESHOLD = 168_000;
export const STANDARD_SHIPPING_FEE = 19_600;
