import { NextResponse, type NextRequest } from 'next/server'
import { verifySession } from './lib/session'

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Skip middleware for API routes, static files, and parent portal
  if (
    pathname.startsWith('/api/') ||
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/favicon.ico') ||
    pathname.startsWith('/parent/')
  ) {
    return NextResponse.next()
  }

  // Skip session verification for root path (will redirect anyway)
  if (pathname === '/') {
    return NextResponse.next()
  }

  // Only verify session for protected routes or auth pages
  const needsSessionCheck = 
    pathname.startsWith('/dashboard') || 
    pathname.startsWith('/login') || 
    pathname.startsWith('/register')

  if (!needsSessionCheck) {
    return NextResponse.next()
  }

  const session = await verifySession()

  // If session verification failed and user is trying to access protected routes
  // Clear the invalid cookie and redirect to login
  if (!session && pathname.startsWith('/dashboard')) {
    const response = NextResponse.redirect(new URL('/login', request.url))
    response.cookies.delete('session')
    return response
  }

  // Redirect to dashboard if already logged in and trying to access auth pages
  if (session && (pathname.startsWith('/login') || pathname.startsWith('/register'))) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!api/|_next/static|_next/image|favicon.ico).*)',
  ],
}
