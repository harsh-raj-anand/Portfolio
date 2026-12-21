/**
 * Resolves a public asset path cleanly against Vite's configured BASE_URL,
 * ensuring compatibility with both root user sites and /<repo>/ subpaths.
 */
export function assetUrl(relativePath: string): string {
  const cleaned = relativePath.replace(/^\/+/, '');
  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${cleaned}`;
}

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}
