import type { APIRoute } from 'astro';
import {
  ensureUniqueSlug,
  getAllPostsAdmin,
  getCloudflareEnv,
  getPublishedPosts,
} from '../../../lib/d1-posts';
import { isAdminAuthenticated } from '../../../lib/admin-auth';

export const prerender = false;

function estimateReadTime(content: string): string {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 180));
  return `${minutes} Menit Baca`;
}

export const GET: APIRoute = async ({ request, url }) => {
  const env = await getCloudflareEnv();
  if (!env.DB) {
    return new Response(JSON.stringify({ error: 'D1 database tidak tersedia.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const showAll = url.searchParams.get('all') === '1';
  if (showAll) {
    const authed = await isAdminAuthenticated(request, env);
    if (!authed) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    const posts = await getAllPostsAdmin(env.DB);
    return new Response(JSON.stringify({ posts }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const posts = await getPublishedPosts(env.DB);
  return new Response(JSON.stringify({ posts }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};

export const POST: APIRoute = async ({ request }) => {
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

  const slug = await ensureUniqueSlug(env.DB, rawSlug || title);
  const result = await env.DB.prepare(
    `INSERT INTO posts (slug, title, category, excerpt, content, image, read_time, published)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(slug, title, category, excerpt, content, image, readTime, published)
    .run();

  const created = await env.DB.prepare('SELECT * FROM posts WHERE id = ?')
    .bind(result.meta.last_row_id)
    .first();

  return new Response(JSON.stringify({ ok: true, post: created }), {
    status: 201,
    headers: { 'Content-Type': 'application/json' },
  });
};
