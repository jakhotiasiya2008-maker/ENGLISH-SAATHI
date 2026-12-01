import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const response = NextResponse.next({
    request,
  });

  const pathname = request.nextUrl.pathname;

  // Static assets, health check, manifest, service worker bypass
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api/health") ||
    pathname.startsWith("/icons") ||
    pathname === "/manifest.webmanifest" ||
    pathname === "/sw.js" ||
    pathname === "/offline" ||
    pathname === "/privacy" ||
    pathname.match(/\.(png|jpg|jpeg|gif|svg|ico|webp)$/)
  ) {
    return response;
  }

  const sessionToken = request.cookies.get("saathi_session")?.value;
  const authUid = request.cookies.get("saathi_auth_uid")?.value;
  const isGuestMode = request.cookies.get("saathi_guest_mode")?.value === "true";
  const isAuthenticated = Boolean(sessionToken || authUid);
  const hasAccess = isAuthenticated || isGuestMode;

  const isAuthPage = pathname.startsWith("/auth");

  // Redirect authenticated user away from sign-in/up to dashboard
  if (isAuthenticated && isAuthPage && !pathname.includes("reset-password")) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // Root page redirects to dashboard if logged in or in guest mode
  if (pathname === "/") {
    if (hasAccess) {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
    return response;
  }

  // Protected application routes
  const protectedPrefixes = [
    "/dashboard",
    "/learn",
    "/practice",
    "/builder",
    "/tutor",
    "/dictionary",
    "/profile",
    "/grammar",
    "/quiz",
  ];

  const isProtectedRoute = protectedPrefixes.some((prefix) =>
    pathname.startsWith(prefix)
  );

  if (isProtectedRoute && !hasAccess) {
    const redirectUrl = new URL("/auth/sign-in", request.url);
    redirectUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(redirectUrl);
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
