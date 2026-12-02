import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_SESSION_COOKIE = "hrix_leads_admin";
export const ADMIN_SESSION_SECONDS = 8 * 60 * 60;

function sessionSignature(encodedPayload: string, password: string): string {
  return createHmac("sha256", password).update(encodedPayload).digest("base64url");
}

export function adminPasswordMatches(candidate: string, password: string): boolean {
  const candidateBytes = Buffer.from(candidate);
  const passwordBytes = Buffer.from(password);
  return (
    candidateBytes.length === passwordBytes.length &&
    timingSafeEqual(candidateBytes, passwordBytes)
  );
}

export function createAdminSessionToken(password: string): string {
  const payload = Buffer.from(
    JSON.stringify({ exp: Math.floor(Date.now() / 1000) + ADMIN_SESSION_SECONDS }),
  ).toString("base64url");
  return `${payload}.${sessionSignature(payload, password)}`;
}

export function verifyAdminSessionToken(token: string, password: string): boolean {
  const [payload, signature, extra] = token.split(".");
  if (!payload || !signature || extra) return false;

  const expected = Buffer.from(sessionSignature(payload, password));
  const received = Buffer.from(signature);
  if (expected.length !== received.length || !timingSafeEqual(expected, received)) {
    return false;
  }

  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      exp?: unknown;
    };
    return typeof data.exp === "number" && data.exp > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}

export async function hasAdminSession(): Promise<boolean> {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return false;
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  return token ? verifyAdminSessionToken(token, password) : false;
}
