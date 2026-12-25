// 以指定语言运行 Astro CLI，用于本地开发与预览：
//   node scripts/with-locale.mjs zh dev       （package.json 里的 dev:zh）
//   node scripts/with-locale.mjs zh preview   （package.json 里的 preview:zh）
// Windows 下设置环境变量不方便，所以由这里代为传入 SITE_LOCALE。
import { runAstro } from './astro.mjs';

const [locale, ...args] = process.argv.slice(2);

if (locale !== 'en' && locale !== 'zh') {
  console.error('用法: node scripts/with-locale.mjs <en|zh> <command>');
  process.exit(2);
}

process.exit(runAstro(locale, args));
