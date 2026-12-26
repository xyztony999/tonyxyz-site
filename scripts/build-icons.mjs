// 生成站点图标与分享图，全部来自「张」字印章（src/assets/seal-path.json）。
// 产物直接提交，日常不需要运行；改了印章再跑：pnpm icons
//   public/favicon-32.png、icon-192.png、apple-touch-icon.png   sharp 把 SVG 光栅化
//   public/og-en.png、og-zh.png                                  本机 Chrome / Edge 无头渲染 scripts/og.html
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(root, 'public');
// 和 src/styles/global.css 浅色主题的 --seal、--paper 一致
const SEAL = '#c8321c';
const PAPER = '#f6f6f3';

const { d } = JSON.parse(await readFile(path.join(root, 'src/assets/seal-path.json'), 'utf8'));

function sealSvg(size, { rounded = true } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100">
  <rect width="100" height="100" rx="${rounded ? 12 : 0}" fill="${SEAL}"></rect>
  <path d="${d}" fill="${PAPER}"></path>
</svg>`;
}

async function writeIcon(file, size, options) {
  // 先按 4 倍尺寸光栅化再缩小，边缘更平滑
  const input = Buffer.from(sealSvg(size * 4, options));
  await mkdir(publicDir, { recursive: true });
  await sharp(input).resize(size, size).png().toFile(path.join(publicDir, file));
  console.log(`  public/${file}  ${size}×${size}`);
}

await writeIcon('favicon-32.png', 32);
await writeIcon('icon-192.png', 192);
// iOS 会给透明区域垫黑底，所以触屏图标铺满印泥红、不切圆角（系统自己会裁形）
await writeIcon('apple-touch-icon.png', 180, { rounded: false });

// 分享图：把占位符填进 scripts/og.html，再用本机浏览器的无头模式渲染（1200×630）
const browsers = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
].filter(Boolean);

const browser = browsers.find((candidate) => existsSync(candidate));
if (!browser) {
  console.warn('  ! 没找到 Chrome / Edge，跳过分享图（可用 CHROME_PATH 指定浏览器路径）');
} else {
  const cacheDir = path.join(root, 'node_modules', '.cache');
  await mkdir(cacheDir, { recursive: true });
  const template = await readFile(path.join(root, 'scripts', 'og.html'), 'utf8');
  const fontUrl = pathToFileURL(
    path.join(root, 'node_modules', '@fontsource-variable', 'golos-text', 'files', 'golos-text-latin-wght-normal.woff2'),
  ).href;
  // 中文用站点自己的字体子集，分享图里的汉字和网页里是同一款字
  const cjkFontUrl = pathToFileURL(path.join(root, 'src', 'assets', 'fonts', 'noto-sans-sc-subset.woff2')).href;

  for (const lang of ['en', 'zh']) {
    const html = template
      .replaceAll('__LANG__', lang)
      .replaceAll('__SEAL_PATH__', d)
      .replaceAll('__FONT_URL__', fontUrl)
      .replaceAll('__CJK_FONT_URL__', cjkFontUrl);
    const source = path.join(cacheDir, `og-${lang}.html`);
    const output = path.join(publicDir, `og-${lang}.png`);
    await writeFile(source, html);
    const result = spawnSync(
      browser,
      [
        '--headless=new',
        '--disable-gpu',
        '--hide-scrollbars',
        '--no-first-run',
        '--allow-file-access-from-files',
        '--proxy-server=direct://',
        '--proxy-bypass-list=*',
        `--user-data-dir=${path.join(cacheDir, 'og-profile')}`,
        '--window-size=1200,630',
        '--virtual-time-budget=4000',
        `--screenshot=${output}`,
        pathToFileURL(source).href,
      ],
      { stdio: 'ignore' },
    );
    if (result.status !== 0 || !existsSync(output)) {
      console.warn(`  ! 分享图 ${lang} 渲染失败`);
      continue;
    }
    console.log(`  public/og-${lang}.png  1200×630`);
  }
}
