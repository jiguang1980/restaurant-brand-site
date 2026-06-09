import { NextResponse } from "next/server";
import { SESSION_COOKIE, adminEmail, adminPassword, sessionSecret } from "@/lib/auth";

export async function POST(request: Request) {
  const formData = await request.formData();
  const email = String(formData.get("email") || "");
  const password = String(formData.get("password") || "");

  if (email !== adminEmail() || password !== adminPassword()) {
    return NextResponse.redirect(new URL("/admin/login?error=1", request.url), {
      status: 303
    });
  }

  const response = NextResponse.redirect(new URL("/admin", request.url), {
    status: 303
  });
  response.cookies.set(SESSION_COOKIE, sessionSecret(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12
  });
  return response;
}
