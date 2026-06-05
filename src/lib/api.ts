"use client";

/**
 * Thin client for the local json-server (data/db.json).
 * Base URL defaults to http://localhost:4000 — override with NEXT_PUBLIC_API_URL.
 *
 * This only works when you run `npm run server` (or `npm run studio`) locally,
 * which is exactly what makes the dashboard private: on the deployed site there
 * is no json-server to talk to, so editing simply isn't possible there.
 */
export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export type Resource =
  | "projects"
  | "experience"
  | "skills"
  | "stats"
  | "education"
  | "languages";

async function handle<T>(res: Response): Promise<T> {
  if (!res.ok) {
    throw new Error(`${res.status} ${res.statusText}`);
  }
  return res.json() as Promise<T>;
}

export async function list<T>(resource: Resource): Promise<T[]> {
  return handle<T[]>(await fetch(`${API_URL}/${resource}`, { cache: "no-store" }));
}

export async function create<T>(resource: Resource, body: unknown): Promise<T> {
  return handle<T>(
    await fetch(`${API_URL}/${resource}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
  );
}

export async function update<T>(
  resource: Resource,
  id: number | string,
  body: unknown
): Promise<T> {
  return handle<T>(
    await fetch(`${API_URL}/${resource}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
  );
}

export async function remove(resource: Resource, id: number | string): Promise<void> {
  const res = await fetch(`${API_URL}/${resource}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
}

export async function getProfile<T>(): Promise<T> {
  return handle<T>(await fetch(`${API_URL}/profile`, { cache: "no-store" }));
}

export async function updateProfile<T>(body: unknown): Promise<T> {
  return handle<T>(
    await fetch(`${API_URL}/profile`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
  );
}

export async function ping(): Promise<boolean> {
  try {
    const res = await fetch(`${API_URL}/profile`, { cache: "no-store" });
    return res.ok;
  } catch {
    return false;
  }
}
