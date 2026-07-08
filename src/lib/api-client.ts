// src/lib/api-client.ts

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://localhost:8000/api';
export const IMAGE_BASE_URL = process.env.NEXT_PUBLIC_IMAGE_BASE_URL || 'http://localhost:8080';

export function getOrCreateGuestId(): string {
  if (typeof window === "undefined") return "";
  
  let guestId = localStorage.getItem("pas_guest_id");
  if (!guestId) {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
      guestId = crypto.randomUUID();
    } else {
      guestId = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
      });
    }
    localStorage.setItem("pas_guest_id", guestId);
  }
  return guestId;
}

// Custom request configurations typing engine fixed here
export async function requestAPI<T = any>(
  endpoint: string, 
  options: Omit<RequestInit, 'headers'> & { headers?: Record<string, string> } = {}, 
  isTextResponse = false
): Promise<T> {
  const headers = new Headers();
  
  if (!(options.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }

  // Custom configuration options copy context headers mapping logic
  if (options.headers) {
    Object.entries(options.headers).forEach(([key, value]) => {
      headers.set(key, value);
    });
  }

  const config: RequestInit = {
    ...options,
    headers,
    // IMPORTANT: Next.js fetch() caches GET requests by default.
    // Without this, cart/product data can go stale after add/update/delete.
    cache: "no-store",
  };

  const response = await fetch(`${API_URL}${endpoint}`, config);

  if (!response.ok) {
    throw new Error(`PAS Global API Error: ${response.statusText}`);
  }

  if (isTextResponse) {
    return (await response.text()) as unknown as T;
  }

  return response.json();
}