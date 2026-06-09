import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const SESSION_COOKIE = "restaurant_admin_session";

export function adminEmail() {
  return process.env.ADMIN_EMAIL || "admin@example.com";
}

export function adminPassword() {
  return process.env.ADMIN_PASSWORD || "change-this-password";
}

export function sessionSecret() {
  return process.env.ADMIN_SESSION_SECRET || "dev-session-secret";
}

export async function isAdminSignedIn() {
  const store = await cookies();
  return store.get(SESSION_COOKIE)?.value === sessionSecret();
}

export async function requireAdmin() {
  if (!(await isAdminSignedIn())) {
    redirect("/admin/login");
  }
}
