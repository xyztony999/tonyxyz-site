import { locale } from './locale';

// 构建期在 Node 里算好，页面输出的是静态文本。UTC 避免本机时区把月底的日期挪到下个月。
const formatter =
  locale === 'zh'
    ? new Intl.DateTimeFormat('zh-CN', { year: 'numeric', month: 'long', timeZone: 'UTC' })
    : new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'short', timeZone: 'UTC' });

/** ISO 时间 → 「Dec 2026」/「2026年12月」 */
export function monthYear(iso: string): string {
  return formatter.format(new Date(iso));
}
