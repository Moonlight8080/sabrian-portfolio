/**
 * Security utilities for static frontend URL and text hygiene.
 */

const ALLOWED_PROTOCOLS = new Set(["https:", "mailto:"]);

export function getSafeExternalUrl(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl);
    if (!ALLOWED_PROTOCOLS.has(parsed.protocol)) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export function sanitizePlainText(input: string, maxLength = 1500): string {
  // Strip ASCII control characters (except tab/newline/carriage return) and angle brackets
  let filtered = "";
  for (const ch of input) {
    const code = ch.charCodeAt(0);
    const isAllowedWhitespace = code === 9 || code === 10 || code === 13;
    const isControl = (code >= 0 && code <= 31 && !isAllowedWhitespace) || code === 127;
    if (!isControl && ch !== "<" && ch !== ">") {
      filtered += ch;
    }
  }
  return filtered.trim().slice(0, maxLength);
}

export function isValidEmailFormat(email: string): boolean {
  const trimmed = email.trim();
  if (trimmed.length === 0 || trimmed.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}
