import { headers } from "next/headers";

async function getBaseUrl() {
  const h = await headers();
  const host = h.get("host")!;
  const protocol = process.env.NODE_ENV === "development" ? "http" : "https";
  return `${protocol}://${host}`;
}


export async function api<T>(endpoint: string, options?: RequestInit) {
  try {
    const baseUrl = await getBaseUrl();
    const url = `${baseUrl}${endpoint}`;

    const res = await fetch(url, {
      cache: "no-store",
      ...options,
    });
    if (!res.ok) {
      const errorBody = await res.text();
      return {
        data: null as T | null,
        error: `Request failed: ${res.status} ${res.statusText} — ${errorBody}`,
      };
    }

    
    const json = (await res.json()) as T;

    return {
      data: json,
      error: null,
    };
    
    
  } catch (error: any) {
    return {
      data: null as T | null,
      error: error.message ?? "Unknown error",
    };
  }
}



