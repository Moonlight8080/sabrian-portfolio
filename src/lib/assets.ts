import fs from "node:fs";
import path from "node:path";

const PUBLIC_ROOT = path.resolve(process.cwd(), "public");

/**
 * Safely checks on the server whether a public asset file exists on disk.
 * Prevents path traversal outside public/ and returns false for invalid inputs.
 */
export function assetExists(publicRelativePath: string): boolean {
  if (!publicRelativePath || !publicRelativePath.startsWith("/")) {
    return false;
  }

  const normalizedRel = publicRelativePath.replace(/^\/+/, "");
  const resolved = path.resolve(PUBLIC_ROOT, normalizedRel);

  if (
    resolved !== PUBLIC_ROOT &&
    !resolved.startsWith(`${PUBLIC_ROOT}${path.sep}`)
  ) {
    return false;
  }

  try {
    return fs.existsSync(resolved) && fs.statSync(resolved).isFile();
  } catch {
    return false;
  }
}

/**
 * Builds a deterministic manifest mapping each expected public asset path
 * to a boolean indicating whether the file is currently present on disk.
 */
export function buildAssetManifest(paths: string[]): Record<string, boolean> {
  const manifest: Record<string, boolean> = {};
  for (const assetPath of paths) {
    if (assetPath) {
      manifest[assetPath] = assetExists(assetPath);
    }
  }
  return manifest;
}
