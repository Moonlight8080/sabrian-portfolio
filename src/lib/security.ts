const ALLOWED_EXTERNAL_PROTOCOLS = new Set(["https:", "mailto:"]);

/**
 * Validates that an external URL uses an explicitly allowed safe protocol.
 * Rejects javascript:, data:, vbscript:, http:, or malformed URLs.
 */
export function safeExternalUrl(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    if (!ALLOWED_EXTERNAL_PROTOCOLS.has(parsed.protocol)) {
      throw new Error(`Disallowed URL protocol: ${parsed.protocol}`);
    }
    return parsed.toString();
  } catch {
    throw new Error(`Invalid external URL provided: ${rawUrl}`);
  }
}

/**
 * Serializes JSON-LD safely for embedding inside a <script type="application/ld+json">
 * element by escaping HTML-sensitive characters to prevent script breakout.
 */
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

/**
 * Returns a validated canonical base URL from NEXT_PUBLIC_SITE_URL,
 * falling back cleanly to http://localhost:3000 when no production domain is configured.
 */
export function getSiteUrl(): URL {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    try {
      const parsed = new URL(configured);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed;
      }
    } catch {
      // Fall through to safe local default if env var is malformed
    }
  }
  return new URL("http://localhost:3000");
}
