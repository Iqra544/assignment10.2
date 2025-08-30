import { NextResponse } from "next/server";

const locales = ["eng", "ar"];

// Redirect "/" to "/eng" and ensure only valid locales are used
export function middleware(req) {
  const { pathname } = req.nextUrl;

  // Allow next internals, static files, etc.
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/favicon") ||
    pathname.startsWith("/assets")
  ) {
    return NextResponse.next();
  }

  // If path is exactly "/", redirect to default locale
  if (pathname === "/") {
    const url = req.nextUrl.clone();
    url.pathname = "/eng";
    return NextResponse.redirect(url);
  }

  // Validate first segment as locale
  const seg = pathname.split("/")[1];
  if (!locales.includes(seg)) {
    const url = req.nextUrl.clone();
    url.pathname = "/eng";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}
