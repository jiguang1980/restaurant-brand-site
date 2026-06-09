import { NextRequest, NextResponse } from "next/server";

const SESSION_COOKIE = "restaurant_admin_session";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (!pathname.startsWith("/admin") || pathname === "/admin/login") {
    return NextResponse.next();
  }

  const expected = process.env.ADMIN_SESSION_SECRET || "dev-session-secret";
  const actual = request.cookies.get(SESSION_COOKIE)?.value;
  if (actual === expected) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = "/admin/login";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/admin/:path*"]
};
