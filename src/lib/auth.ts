import crypto from "node:crypto";
import { cookies } from "next/headers";

/**
 * Server-only dashboard auth.
 *
 * The password lives in DASHBOARD_PASSWORD (NOT NEXT_PUBLIC_*), so it is never
 * shipped to the browser bundle. Login is verified on the server; on success we
 * set an httpOnly, signed session cookie that the browser can read but not forge.
 */

export const COOKIE_NAME = "dash_session";

const PASSWORD = process.env.DASHBOARD_PASSWORD || "admin";
// Signing key: a dedicated secret if provided, otherwise derived from the
// password so the session token auto-invalidates whenever the password changes.
const SECRET = process.env.DASHBOARD_SECRET || `${PASSWORD}::portfolio-dashboard`;

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyPassword(input: string): boolean {
  return safeEqual(input, PASSWORD);
}

/** Opaque session token bound to the current password/secret. */
export function createToken(): string {
  return crypto.createHmac("sha256", SECRET).update("authenticated").digest("hex");
}

export function isValidToken(token?: string): boolean {
  if (!token) return false;
  return safeEqual(token, createToken());
}

/** Read the session cookie on the server and check it. */
export async function isAuthed(): Promise<boolean> {
  const store = await cookies();
  return isValidToken(store.get(COOKIE_NAME)?.value);
}
