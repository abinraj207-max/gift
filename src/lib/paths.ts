const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "/gift";

/**
 * Prefixes root-relative local asset paths (e.g. "/images/...") with the
 * configured GitHub Pages basePath ("/gift") without double-prefixing.
 */
export function withBasePath(src: string): string {
  if (!src) return src;
  if (
    src.startsWith("http://") ||
    src.startsWith("https://") ||
    src.startsWith("data:") ||
    src.startsWith("blob:")
  ) {
    return src;
  }

  const normalized = src.startsWith("/") ? src : `/${src}`;
  if (!BASE_PATH || normalized === BASE_PATH || normalized.startsWith(`${BASE_PATH}/`)) {
    return normalized;
  }
  return `${BASE_PATH}${normalized}`;
}
