import type { APIRoute } from 'astro';
import { ensureUniqueSlug, getCloudflareEnv } from '../../../lib/d1-posts';
import { isAdminAuthenticated } from '../../../lib/admin-auth';

export const prerender = false;

function estimateReadTime(content: string): string {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 180));
  return `${minutes} Menit Baca`;
}

export const PUT: APIRoute = async ({ params, request }) => {
  const env = await getCloudflareEnv();
  if (!env.DB) {
    return new Response(JSON.stringify({ error: 'D1 database tidak tersedia.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const authed = await isAdminAuthenticated(request, env);
  if (!authed) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const id = Number(params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return new Response(JSON.stringify({ error: 'ID artikel tidak valid.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const existing = await env.DB.prepare('SELECT id FROM posts WHERE id = ? LIMIT 1')
    .bind(id)
    .first<{ id: number }>();
  if (!existing) {
    return new Response(JSON.stringify({ error: 'Artikel tidak ditemukan.' }), {
      status: 404,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  let body: Record<string, unknown> = {};
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: 'JSON tidak valid.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const title = String(body.title ?? '').trim();
  const category = String(body.category ?? 'Panduan Niaga').trim() || 'Panduan Niaga';
  const excerpt = String(body.excerpt ?? '').trim();
  const content = String(body.content ?? '').trim();
  const image = String(body.image ?? '/images/cars/elf-nmr.webp').trim() || '/images/cars/elf-nmr.webp';
  const rawSlug = String(body.slug ?? '').trim();
  const readTime = String(body.read_time ?? '').trim() || estimateReadTime(content);
  const published = body.published === false || body.published === 0 ? 0 : 1;

  if (!title || !excerpt || !content) {
    return new Response(
      JSON.stringify({ error: 'Judul, ringkasan, dan isi artikel wajib diisi.' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }

  const slug = await ensureUniqueSlug(env.DB, rawSlug || title, id);
  await env.DB.prepare(
    `UPDATE posts
     SET slug = ?, title = ?, category = ?, excerpt = ?, content = ?, image = ?, read_time = ?, published = ?, updated_at = datetime('now')
     WHERE id = ?`
  )
    .bind(slug, title, category, excerpt, content, image, readTime, published, id)
    .run();

  const updated = await env.DB.prepare('SELECT * FROM posts WHERE id = ?').bind(id).first();
  return new Response(JSON.stringify({ ok: true, post: updated }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};

export const DELETE: APIRoute = async ({ params, request }) => {
  const env = await getCloudflareEnv();
  if (!env.DB) {
    return new Response(JSON.stringify({ error: 'D1 database tidak tersedia.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const authed = await isAdminAuthenticated(request, env);
  if (!authed) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const id = Number(params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return new Response(JSON.stringify({ error: 'ID artikel tidak valid.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  await env.DB.prepare('DELETE FROM posts WHERE id = ?').bind(id).run();
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
