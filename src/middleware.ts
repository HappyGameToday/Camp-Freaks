import NextAuth from "next-auth";
import { NextResponse } from "next/server";
import { authConfig } from "@/lib/auth.config";

// Reads role/skillLevel from the DB on every request (see auth.config.ts) — needs the
// Node.js runtime, not the default Edge runtime, since it goes through Prisma.
export const runtime = "nodejs";

const { auth } = NextAuth(authConfig);

const EXEMPT_PREFIXES = ["/onboarding", "/login", "/register", "/api", "/about", "/_next"];

export default auth((req) => {
  const { pathname } = req.nextUrl;
  if (EXEMPT_PREFIXES.some((p) => pathname.startsWith(p)) || pathname.includes(".")) {
    return NextResponse.next();
  }

  const user = req.auth?.user;
  if (user?.role === "CAMPER" && !user.skillLevel) {
    return NextResponse.redirect(new URL("/onboarding/quiz", req.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
