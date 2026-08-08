const CARD_BRANDS = ["Visa", "Mastercard", "American Express"] as const;

// Generates plausible-looking but entirely fake payment method details for the
// simulated checkout — never real card data, never collected from the user.
export function randomFakeCard(): { brand: string; last4: string } {
  const brand = CARD_BRANDS[Math.floor(Math.random() * CARD_BRANDS.length)];
  const last4 = String(Math.floor(1000 + Math.random() * 9000));
  return { brand, last4 };
}
