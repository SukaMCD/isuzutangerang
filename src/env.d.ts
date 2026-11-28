/// <reference types="astro/client" />
/// <reference path="../node_modules/@astrojs/cloudflare/types.d.ts" />

interface Env {
  DB: D1Database;
  ADMIN_PASSWORD?: string;
  SESSION_SECRET?: string;
}
