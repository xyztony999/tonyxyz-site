import { LOCALES, type Locale } from '../config/site';

/** 本次构建的语言，由 SITE_LOCALE 决定（见 scripts/build.mjs） */
export const locale: Locale = process.env.SITE_LOCALE === 'zh' ? 'zh' : 'en';
export const site = LOCALES[locale];
export const otherLocale: Locale = locale === 'zh' ? 'en' : 'zh';

/** 按当前语言取文案 */
export function pick<T>(dict: Record<Locale, T>): T {
  return dict[locale];
}

/** 当前语言站点上的绝对地址 */
export function abs(pathname: string): string {
  return new URL(pathname, site.url).href;
}

/** 另一种语言站点上的同一个页面（两个语言版本分属不同域名） */
export function alt(pathname: string): string {
  return new URL(pathname, LOCALES[otherLocale].url).href;
}

export const routes = {
  home: () => '/',
  projects: () => '/projects/',
  project: (slug: string) => `/projects/${slug}/`,
  experience: () => '/experience/',
  about: () => '/about/',
} as const;
