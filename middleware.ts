import { NextResponse, type NextRequest } from 'next/server';
import { updateSession } from '@/lib/supabase/middleware';

const APP_PREFIXES = [
  '/home',
  '/browse',
  '/search',
  '/watch',
  '/shorts',
  '/music',
  '/podcasts',
  '/sports',
  '/market',
  '/library',
  '/watchlist',
  '/history',
  '/notifications',
  '/profile',
  '/settings',
];

const AUTH_PREFIXES = [
  '/login',
  '/register',
  '/forgot-password',
  '/reset-password',
  '/verify-email',
];

function matches(pathname: string, prefixes: string[]) {
  return prefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

/**
 * Server-side route guard. When the backend is unconfigured the read-only app
 * shell is available in a clearly labelled setup preview, but no user is
 * simulated and creator/admin/settings actions remain unavailable. As soon as
 * Supabase is configured, every application route requires a real session.
 */
export async function middleware(request: NextRequest) {
  const { response, user, configured } = await updateSession(request);
  const { pathname, search } = request.nextUrl;

  const applyHeaders = (res: NextResponse) => {
    res.headers.set('X-Content-Type-Options', 'nosniff');
    res.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.headers.set('X-Frame-Options', 'DENY');
    res.headers.set(
      'Permissions-Policy',
      'camera=(), microphone=(), geolocation=(), fullscreen=(self), picture-in-picture=(self)',
    );
    res.headers.set('X-Zimflix-Backend', configured ? 'configured' : 'setup-preview');
    return res;
  };

  if (configured) {
    const isAppRoute = matches(pathname, APP_PREFIXES);
    const isCreatorRoute = pathname === '/creator' || pathname.startsWith('/creator/');
    const isAdminRoute = pathname === '/admin' || pathname.startsWith('/admin/');
    const isProtectedStudyRoute =
      pathname === '/study/lesson' || pathname.startsWith('/study/lesson/');
    const isAuthRoute = matches(pathname, AUTH_PREFIXES);

    if (
      (isAppRoute || isCreatorRoute || isAdminRoute || isProtectedStudyRoute) &&
      !user
    ) {
      const url = request.nextUrl.clone();
      url.pathname = '/login';
      url.search = `?next=${encodeURIComponent(pathname + search)}`;
      return applyHeaders(NextResponse.redirect(url));
    }

    if (isAuthRoute && user) {
      const url = request.nextUrl.clone();
      url.pathname = '/home';
      url.search = '';
      return applyHeaders(NextResponse.redirect(url));
    }
  }

  return applyHeaders(response);
}

export const config = {
  runtime: 'experimental-edge',
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|brand/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|css|js|map|txt|xml|woff2?)$).*)',
  ],
};
