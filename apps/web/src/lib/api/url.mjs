export function normalizeApiOrigin(value) {
  const trimmed = value?.trim();
  if (!trimmed) throw new Error("BIZCOMPLY_API_URL is not configured.");
  const url = new URL(trimmed);
  if (!["http:", "https:"].includes(url.protocol)) throw new Error("BIZCOMPLY_API_URL must use HTTP or HTTPS.");
  if (url.username || url.password || url.search || url.hash) throw new Error("BIZCOMPLY_API_URL must be an origin without credentials, query, or fragment.");
  return url.origin;
}
