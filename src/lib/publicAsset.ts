/** Resolve public assets for both a custom domain and a GitHub project path. */
export function publicAsset(path: string): string {
  const base = import.meta.env.BASE_URL;
  if (!path.startsWith('/') || path.startsWith('//') || base === '/' || path.startsWith(base)) return path;
  return base + path.slice(1);
}
