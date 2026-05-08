import { NextRequest, NextResponse } from "next/server";

const allowedExactPaths = new Set([
  "/",
  "/services",
  "/about",
  "/gallery",
  "/estimate",
  "/booking",
  "/booking/success",
  "/checkout",
  "/pricing",
  "/contact",
  "/robots.txt",
  "/sitemap.xml",
  "/favicon.ico"
]);

const allowedPrefixes = [
  "/admin",
  "/api/admin",
  "/api/elevate",
  "/images",
  "/_next"
];

function isAllowedPath(pathname: string) {
  if (allowedExactPaths.has(pathname)) return true;
  return allowedPrefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/studio")) {
    if (process.env.ENABLE_STUDIO_PUBLIC_ROUTES === "true") {
      return NextResponse.next();
    }
    if (pathname.startsWith("/api/")) {
      return NextResponse.json({ error: "Not found." }, { status: 404 });
    }
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (isAllowedPath(pathname)) {
    return NextResponse.next();
  }

  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }

  return NextResponse.redirect(new URL("/", request.url));
}

export const config = {
  matcher: ["/((?!.*\\..*).*)", "/robots.txt", "/sitemap.xml", "/favicon.ico", "/api/:path*"]
};
