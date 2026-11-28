import type { APIRoute } from 'astro';
import { getCloudflareEnv } from '../../../lib/d1-posts';

export const prerender = false;

interface MediaRow {
  mime_type: string;
  data: ArrayBuffer | number[] | Uint8Array;
}

export const GET: APIRoute = async ({ params }) => {
  const env = await getCloudflareEnv();
  if (!env.DB) {
    return new Response('Not found', { status: 404 });
  }

  const id = Number(params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return new Response('Not found', { status: 404 });
  }

  const row = await env.DB.prepare(
    'SELECT mime_type, data FROM media WHERE id = ? LIMIT 1'
  )
    .bind(id)
    .first<MediaRow>();

  if (!row) {
    return new Response('Not found', { status: 404 });
  }

  const body =
    row.data instanceof Uint8Array
      ? row.data
      : row.data instanceof ArrayBuffer
        ? new Uint8Array(row.data)
        : new Uint8Array(row.data);

  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': row.mime_type || 'image/webp',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
