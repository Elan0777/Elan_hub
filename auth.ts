import { cookies } from "next/headers";
import { createHmac, timingSafeEqual } from "crypto";

function token() {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) throw new Error("ADMIN_PASSWORD is not configured.");
  return createHmac("sha256", password).update("elan-admin-session").digest("hex");
}
export async function isAdmin() {
  const jar = await cookies();
  const value = jar.get("elan_admin")?.value || "";
  const expected = token();
  try {
    return value.length === expected.length && timingSafeEqual(Buffer.from(value), Buffer.from(expected));
  } catch { return false; }
}
export function adminToken() { return token(); }
