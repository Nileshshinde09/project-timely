/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(request: NextRequest) {
  const token = await getToken({ req: request });
  const isAuthenticated = !!token;
  const path = request.nextUrl.pathname;
  // Protected paths requiring authentication
  const protectedPaths = [
    "/dashboard",
    "/profile",
    "/settings",
    "/auth/set-username",
    "/auth/onboarding",
    "/auth/change-password",
    "/auth/otp",
  ];
  if (!isAuthenticated && protectedPaths.some((p) => path.startsWith(p))) {
    const url = new URL("/auth/signin", request.url);
    url.searchParams.set("callbackUrl", path);
    return NextResponse.redirect(url);
  }
  if (isAuthenticated && token?.id) {
    try {
      const res = await fetch(`${request.nextUrl.origin}/api/user`, {
        headers: { Cookie: request.headers.get("cookie") || "" },
      });

      if (res.ok) {
        const { user } = await res.json();
        // if (!user?.emailVerified && path !== "/auth/otp" && !user.isOAuth)
        //   return NextResponse.redirect(new URL("/auth/otp", request.url));
        if (!user?.username && path !== "/auth/set-username") {
          return NextResponse.redirect(
            new URL("/auth/set-username", request.url)
          );
        }
        if (user?.username && !user?.grantId && path !== "/auth/onboarding") {
          return NextResponse.redirect(
            new URL("/auth/onboarding", request.url)
          );
        }
        if (user?.isBlocked && path !== "/block") {
          return NextResponse.redirect(
            new URL("/block", request.url)
          );
        }
        // if (!user?.isAdmin && path === "/admin/users") {
        //   const previousUrl = request.headers.get("referer") || "/";
        //   return NextResponse.redirect(new URL(previousUrl, request.url));
        // }
      }
    } catch (error) {
      console.error("Middleware error fetching user data:", error);
    }
  }
  // Redirect authenticated users away from auth pages
  const authPaths = ["/auth/signin", "/auth/signup"];
  if (isAuthenticated && authPaths.some((p) => path.startsWith(p))) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};

