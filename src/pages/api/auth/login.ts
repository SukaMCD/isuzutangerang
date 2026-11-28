import type { APIRoute } from 'astro';
import { getCloudflareEnv } from '../../../lib/d1-posts';
import {
  buildSessionCookie,
  createSessionToken,
  getSessionSecret,
  verifyPassword,
} from '../../../lib/admin-auth';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const env = await getCloudflareEnv();
  if (!env.ADMIN_PASSWORD) {
    return new Response(
      JSON.stringify({ error: 'ADMIN_PASSWORD belum dikonfigurasi di server.' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }

  let body: { password?: string } = {};
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: 'Payload tidak valid.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const password = String(body.password ?? '');
  if (!verifyPassword(password, env)) {
    return new Response(JSON.stringify({ error: 'Password salah.' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const token = await createSessionToken(getSessionSecret(env));
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Set-Cookie': buildSessionCookie(token, request.url),
    },
  });
};
