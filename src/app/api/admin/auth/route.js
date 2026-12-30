import { NextResponse } from 'next/server';
import {
  ADMIN_COOKIE_NAME,
  checkRateLimit,
  createAdminSessionToken,
  getAdminCookieOptions,
  getClientIp,
  isAdminConfigured,
  verifyAdminRequest,
  verifySubmittedAdminPassword,
} from '../../../../lib/admin-auth';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const authenticated = await verifyAdminRequest(request);
  return NextResponse.json({
    authenticated,
    configured: isAdminConfigured(),
  });
}

export async function POST(request) {
  try {
    if (!isAdminConfigured()) {
      return NextResponse.json(
        { success: false, error: 'Admin authentication is not configured on the server.' },
        { status: 503 }
      );
    }

    const ip = getClientIp(request);
    const limit = checkRateLimit(`admin-login:${ip}`, 5, 15 * 60 * 1000);
    if (!limit.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: `Too many failed login attempts. Please wait ${limit.retryAfterSeconds} seconds before trying again.`,
        },
        {
          status: 429,
          headers: { 'Retry-After': String(limit.retryAfterSeconds) },
        }
      );
    }

    const body = await request.json().catch(() => ({}));
    const password = typeof body?.password === 'string' ? body.password : '';

    if (!verifySubmittedAdminPassword(password)) {
      return NextResponse.json(
        { success: false, error: 'Invalid Administrator Passcode. Please try again.' },
        { status: 401 }
      );
    }

    const token = createAdminSessionToken();
    const response = NextResponse.json({ success: true, authenticated: true });
    response.cookies.set({
      ...getAdminCookieOptions(),
      value: token,
    });
    return response;
  } catch (error) {
    console.error('Admin login error:', error);
    return NextResponse.json(
      { success: false, error: 'Authentication failed.' },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true, authenticated: false });
  response.cookies.set({
    name: ADMIN_COOKIE_NAME,
    value: '',
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 0,
  });
  return response;
}
