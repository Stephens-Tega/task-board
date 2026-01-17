import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const authToken = request.cookies.get('auth-token')?.value;
  const isLoginPage = request.nextUrl.pathname === '/login';
  const isAuthApi = request.nextUrl.pathname.startsWith('/api/auth');
  const isApiRoute = request.nextUrl.pathname.startsWith('/api');

  // Allow login page without authentication
  if (isLoginPage) {
    return NextResponse.next();
  }

  // Allow auth endpoints without authentication
  if (isAuthApi) {
    return NextResponse.next();
  }

  // Protect API routes (except auth routes)
  if (isApiRoute && !authToken) {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    );
  }

  // Protect home page
  if (request.nextUrl.pathname === '/' && !authToken) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/api/:path*'],
};
