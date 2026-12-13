/**
 * Shared server-only API helper for Next.js SSR, metadata generation, and sitemaps.
 */

export function getBackendApiBaseUrl(): string {
  const rawBase = (
    process.env.BACKEND_URL ||
    process.env.API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "http://localhost:5000"
  )
    .trim()
    .replace(/\/+$/, "");

  return rawBase.endsWith("/api/v1") ? rawBase : `${rawBase}/api/v1`;
}

export async function fetchApiJson<T>(
  endpoint: string,
  options: { revalidate?: number; timeoutMs?: number } = {},
): Promise<{ ok: boolean; status: number; data: T | null }> {
  const { revalidate = 60, timeoutMs = 8000 } = options;
  const baseUrl = getBackendApiBaseUrl();
  const normalizedEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;

  try {
    const response = await fetch(`${baseUrl}${normalizedEndpoint}`, {
      next: { revalidate },
      headers: {
        Accept: "application/json",
      },
      signal: AbortSignal.timeout(timeoutMs),
    });

    if (!response.ok) {
      return { ok: false, status: response.status, data: null };
    }

    const json = (await response.json()) as T;
    return { ok: true, status: response.status, data: json };
  } catch (error) {
    console.error(`[SSR API] Failed fetching ${normalizedEndpoint}:`, error);
    return { ok: false, status: 503, data: null };
  }
}
