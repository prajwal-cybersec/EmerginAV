// Generates a unique, human-readable tracking number for each incident
// Format: EN-XXXXXX (EN = EmerginAV, followed by 6 random alphanumeric chars)

export function generateTrackingNumber() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = 'EN-';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}