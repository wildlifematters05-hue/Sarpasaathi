/**
 * Builds official Google Maps Search URLs without requiring a Google Maps API key.
 * Uses the documented Google Maps Search action:
 * https://www.google.com/maps/search/?api=1&query=...
 */

export function buildGoogleMapsHospitalsByCoordsUrl(lat: number, lng: number): string {
  const query = `hospitals near ${lat.toFixed(6)},${lng.toFixed(6)}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function buildGoogleMapsHospitalsByQueryUrl(locationText: string): string | null {
  const cleaned = locationText.trim();
  if (!cleaned) return null;

  const hasHospitalWord = /\bhospitals?\b|अस्पताल/i.test(cleaned);
  const hasIndia = /\bindia\b|भारत/i.test(cleaned);
  const baseQuery = hasHospitalWord ? cleaned : `hospitals in ${cleaned}`;
  const fullQuery = hasIndia ? baseQuery : `${baseQuery}, India`;

  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullQuery)}`;
}
