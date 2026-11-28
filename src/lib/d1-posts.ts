import { newsList } from '../data/news';

export interface PostRecord {
  id: number;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  image: string;
  read_time: string;
  published: number;
  created_at: string;
  updated_at: string;
}

export async function getCloudflareEnv(): Promise<Partial<Env>> {
  try {
    const mod = await import('cloudflare:workers');
    return (mod.env ?? {}) as Partial<Env>;
  } catch {
    return {};
  }
}

const MONTHS_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

export function formatPostDate(dateStr: string): string {
  const normalized = dateStr.includes('T') ? dateStr : dateStr.replace(' ', 'T') + 'Z';
  const d = new Date(normalized);
  if (Number.isNaN(d.getTime())) return dateStr;
  return `${d.getUTCDate()} ${MONTHS_ID[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

export function splitParagraphs(content: string): string[] {
  const parts = content
    .split(/\r?\n\s*\r?\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length > 0) return parts;
  return content
    .split(/\r?\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 90);
}

export async function ensureUniqueSlug(
  db: D1Database,
  baseSlug: string,
  excludeId?: number
): Promise<string> {
  const cleanBase = slugify(baseSlug) || `artikel-${Date.now()}`;
  let candidate = cleanBase;
  let suffix = 2;

  while (true) {
    const row = excludeId
      ? await db
          .prepare('SELECT id FROM posts WHERE slug = ? AND id != ? LIMIT 1')
          .bind(candidate, excludeId)
          .first<{ id: number }>()
      : await db
          .prepare('SELECT id FROM posts WHERE slug = ? LIMIT 1')
          .bind(candidate)
          .first<{ id: number }>();

    if (!row) return candidate;
    candidate = `${cleanBase}-${suffix}`;
    suffix += 1;
  }
}

function fallbackPosts(): PostRecord[] {
  return newsList.map((n, idx) => ({
    id: idx + 1,
    slug: n.slug,
    title: n.title,
    category: n.category,
    excerpt: n.excerpt,
    content: n.content.join('\n\n'),
    image: n.image,
    read_time: n.readTime,
    published: 1,
    created_at: `2026-11-0${idx + 1} 09:00:00`,
    updated_at: `2026-11-0${idx + 1} 09:00:00`,
  }));
}

export async function getPublishedPosts(db?: D1Database): Promise<PostRecord[]> {
  if (!db) return fallbackPosts();
  try {
    const { results } = await db
      .prepare(
        'SELECT id, slug, title, category, excerpt, content, image, read_time, published, created_at, updated_at FROM posts WHERE published = 1 ORDER BY created_at DESC, id DESC'
      )
      .all<PostRecord>();
    return results ?? [];
  } catch {
    return fallbackPosts();
  }
}

export async function getPostBySlug(
  db: D1Database | undefined,
  slug: string,
  includeDraft = false
): Promise<PostRecord | null> {
  if (!db) {
    return fallbackPosts().find((p) => p.slug === slug) ?? null;
  }
  try {
    const sql = includeDraft
      ? 'SELECT id, slug, title, category, excerpt, content, image, read_time, published, created_at, updated_at FROM posts WHERE slug = ? LIMIT 1'
      : 'SELECT id, slug, title, category, excerpt, content, image, read_time, published, created_at, updated_at FROM posts WHERE slug = ? AND published = 1 LIMIT 1';
    const row = await db.prepare(sql).bind(slug).first<PostRecord>();
    return row ?? null;
  } catch {
    return fallbackPosts().find((p) => p.slug === slug) ?? null;
  }
}

export async function getAllPostsAdmin(db: D1Database): Promise<PostRecord[]> {
  const { results } = await db
    .prepare(
      'SELECT id, slug, title, category, excerpt, content, image, read_time, published, created_at, updated_at FROM posts ORDER BY created_at DESC, id DESC'
    )
    .all<PostRecord>();
  return results ?? [];
}
