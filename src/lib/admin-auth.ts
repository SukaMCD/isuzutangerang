const COOKIE_NAME = 'isuzu_admin_session';
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 hari

function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function hmacSha256(secret: string, payload: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(payload));
  return toHex(sig);
}

export function getSessionSecret(env: Partial<Env>): string {
  return (env.SESSION_SECRET || env.ADMIN_PASSWORD || '').trim();
}

export async function createSessionToken(secret: string): Promise<string> {
  const exp = Date.now() + SESSION_TTL_MS;
  const payload = `admin.${exp}`;
  const sig = await hmacSha256(secret, payload);
  return `${payload}.${sig}`;
}

export async function verifySessionToken(token: string, secret: string): Promise<boolean> {
  if (!token || !secret) return false;
  const parts = token.split('.');
  if (parts.length !== 3 || parts[0] !== 'admin') return false;
  const exp = Number(parts[1]);
  if (!Number.isFinite(exp) || exp < Date.now()) return false;

  const expectedSig = await hmacSha256(secret, `${parts[0]}.${parts[1]}`);
  return constantTimeEqual(parts[2], expectedSig);
}

export function parseCookie(header: string | null, name: string): string {
  if (!header) return '';
  for (const part of header.split(';')) {
    const [k, ...rest] = part.trim().split('=');
    if (k === name) return decodeURIComponent(rest.join('='));
  }
  return '';
}

export async function isAdminAuthenticated(
  request: Request,
  env: Partial<Env>
): Promise<boolean> {
  const secret = getSessionSecret(env);
  if (!secret) return false;
  const token = parseCookie(request.headers.get('cookie'), COOKIE_NAME);
  return verifySessionToken(token, secret);
}

export function verifyPassword(input: string, env: Partial<Env>): boolean {
  const expected = (env.ADMIN_PASSWORD || '').trim();
  if (!expected || !input) return false;
  return constantTimeEqual(input, expected);
}

export function buildSessionCookie(token: string, requestUrl: string): string {
  const isHttps = requestUrl.startsWith('https://');
  const attrs = [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${Math.floor(SESSION_TTL_MS / 1000)}`,
  ];
  if (isHttps) attrs.push('Secure');
  return attrs.join('; ');
}

export function buildClearSessionCookie(requestUrl: string): string {
  const isHttps = requestUrl.startsWith('https://');
  const attrs = [
    `${COOKIE_NAME}=`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    'Max-Age=0',
  ];
  if (isHttps) attrs.push('Secure');
  return attrs.join('; ');
}
