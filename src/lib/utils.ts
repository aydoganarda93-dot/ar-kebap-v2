/**
 * "565 ₺" veya "2.400 ₺" formatındaki fiyat string'ini sayıya çevirir.
 * Noktalı binlik ayracını kaldırır.
 */
export function parsePrice(priceStr?: string): number {
  if (!priceStr) return 0;
  // "2.400 ₺" → "2400" → 2400
  const cleaned = priceStr.replace(/[^\d]/g, "");
  return parseInt(cleaned, 10) || 0;
}

/**
 * Sayıyı "2.400 ₺" formatına çevirir.
 */
export function formatPrice(price: number): string {
  return price.toLocaleString("tr-TR") + " ₺";
}
