import type { APIRoute } from 'astro';
import { site } from '../lib/locale';

// 两个域名各自指向自己的 sitemap，所以按语言各生成一份
export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap-index.xml\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
