import type { APIRoute } from 'astro';
import { getCloudflareEnv } from '../../../lib/d1-posts';
import { isAdminAuthenticated } from '../../../lib/admin-auth';

export const prerender = false;

const ALLOWED_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
const MAX_BYTES = 950 * 1024; // ~950 KB (aman di bawah batas 1 MB row D1)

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

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return new Response(JSON.stringify({ error: 'FormData tidak valid.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const file = formData.get('file');
  if (!(file instanceof File)) {
    return new Response(JSON.stringify({ error: 'File gambar tidak ditemukan.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  if (!ALLOWED_TYPES.has(file.type)) {
    return new Response(
      JSON.stringify({ error: 'Format gambar harus JPG, PNG, WebP, atau GIF.' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }

  if (file.size > MAX_BYTES) {
    return new Response(
      JSON.stringify({ error: 'Ukuran gambar setelah kompresi melebihi 950 KB.' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  const filename = (file.name || 'image.webp').slice(0, 120);

  const result = await env.DB.prepare(
    'INSERT INTO media (filename, mime_type, data) VALUES (?, ?, ?)'
  )
    .bind(filename, file.type, bytes)
    .run();

  const id = result.meta.last_row_id;
  return new Response(
    JSON.stringify({ ok: true, id, url: `/api/media/${id}` }),
    { status: 201, headers: { 'Content-Type': 'application/json' } }
  );
};
