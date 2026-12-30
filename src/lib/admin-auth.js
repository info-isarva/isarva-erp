import crypto from 'crypto';
import { cookies } from 'next/headers';

export const ADMIN_COOKIE_NAME = 'isarva_admin_session';
const SESSION_TTL_SECONDS = 8 * 60 * 60; // 8 hours

// Best-effort in-memory sliding-window rate limiter per serverless instance
const rateLimitBuckets = new Map();

/**
 * Extracts client IP from forwarding headers safely.
 */
export function getClientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return request.headers.get('x-real-ip') || 'unknown';
}

/**
 * Simple sliding-window rate limiter. Returns { allowed, retryAfterSeconds }.
 */
export function checkRateLimit(bucketKey, maxRequests, windowMs) {
  const now = Date.now();
  const windowStart = now - windowMs;
  const timestamps = (rateLimitBuckets.get(bucketKey) || []).filter((ts) => ts > windowStart);

  if (timestamps.length >= maxRequests) {
    const oldest = timestamps[0];
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    rateLimitBuckets.set(bucketKey, timestamps);
    return { allowed: false, retryAfterSeconds };
  }

  timestamps.push(now);
  rateLimitBuckets.set(bucketKey, timestamps);

  // Prevent unbounded growth across long-lived processes
  if (rateLimitBuckets.size > 5000) {
    for (const [key, list] of rateLimitBuckets.entries()) {
      if (!list.length || list[list.length - 1] < windowStart) {
        rateLimitBuckets.delete(key);
      }
    }
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

function getConfiguredAdminPassword() {
  const pwd = process.env.ADMIN_PASSWORD;
  return typeof pwd === 'string' && pwd.length > 0 ? pwd : null;
}

function getSigningKey() {
  const secret = process.env.ADMIN_SESSION_SECRET || getConfiguredAdminPassword();
  if (!secret) return null;
  return crypto.createHash('sha256').update(`isarva-admin-session-v1:${secret}`).digest();
}

/**
 * Constant-time equality check over SHA-256 digests so string length never leaks.
 */
export function timingSafeSecretMatch(provided, expected) {
  if (typeof provided !== 'string' || typeof expected !== 'string' || !provided || !expected) {
    return false;
  }
  const providedDigest = crypto.createHash('sha256').update(provided).digest();
  const expectedDigest = crypto.createHash('sha256').update(expected).digest();
  return crypto.timingSafeEqual(providedDigest, expectedDigest);
}

/**
 * Creates a signed session token (base64url payload + HMAC-SHA256 signature).
 */
export function createAdminSessionToken() {
  const key = getSigningKey();
  if (!key) return null;

  const payload = {
    role: 'admin',
    exp: Date.now() + SESSION_TTL_SECONDS * 1000,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = crypto.createHmac('sha256', key).update(encodedPayload).digest('base64url');
  return `${encodedPayload}.${signature}`;
}

/**
 * Verifies a signed session token's HMAC signature and expiration.
 */
export function verifyAdminSessionToken(token) {
  if (typeof token !== 'string' || !token.includes('.')) return false;
  const key = getSigningKey();
  if (!key) return false;

  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [encodedPayload, signature] = parts;

  const expectedSignature = crypto.createHmac('sha256', key).update(encodedPayload).digest('base64url');
  if (!timingSafeSecretMatch(signature, expectedSignature)) {
    return false;
  }

  try {
    const parsed = JSON.parse(Buffer.from(encodedPayload, 'base64url').toString('utf8'));
    return parsed?.role === 'admin' && typeof parsed?.exp === 'number' && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

export function isAdminConfigured() {
  return Boolean(getConfiguredAdminPassword());
}

export function verifySubmittedAdminPassword(password) {
  const expected = getConfiguredAdminPassword();
  if (!expected) return false;
  return timingSafeSecretMatch(password, expected);
}

/**
 * Verifies whether an incoming Request is authorized as Admin via either:
 * 1) Signed HttpOnly session cookie, OR
 * 2) Explicit Authorization: Bearer <ADMIN_PASSWORD> / x-admin-key header (for server integrations).
 */
export async function verifyAdminRequest(request) {
  const expectedPassword = getConfiguredAdminPassword();
  if (!expectedPassword) return false;

  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
    if (sessionCookie && verifyAdminSessionToken(sessionCookie)) {
      return true;
    }
  } catch {
    // Fallback to request cookie header if outside standard Next request scope
  }

  const rawCookieHeader = request?.headers?.get('cookie') || '';
  if (rawCookieHeader) {
    const match = rawCookieHeader
      .split(';')
      .map((part) => part.trim())
      .find((part) => part.startsWith(`${ADMIN_COOKIE_NAME}=`));
    if (match) {
      const cookieVal = decodeURIComponent(match.slice(ADMIN_COOKIE_NAME.length + 1));
      if (verifyAdminSessionToken(cookieVal)) {
        return true;
      }
    }
  }

  const authHeader = request?.headers?.get('authorization') || request?.headers?.get('x-admin-key');
  const bearerToken = authHeader?.replace(/^Bearer\s+/i, '').trim();
  if (bearerToken && timingSafeSecretMatch(bearerToken, expectedPassword)) {
    return true;
  }

  return false;
}

export function getAdminCookieOptions() {
  return {
    name: ADMIN_COOKIE_NAME,
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_TTL_SECONDS,
  };
}
