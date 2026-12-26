// 中文网页字体子集：思源黑体（Noto Sans SC，SIL OFL 1.1）只保留站点实际用到的字，自托管，两个版本共用。
//
//   pnpm fonts                 重新生成子集。完整的可变字体（15MB）不放进仓库：第一次运行时下载到
//                              node_modules/.cache，校验过 SHA-256 才使用
//   pnpm fonts <字体文件>       用本地已有的完整字体文件
//
// 产物（已提交）：
//   src/assets/fonts/noto-sans-sc-subset.woff2   字体子集，保留字重轴
//   src/assets/fonts/chars.txt                   收录的字，一行
//
// 平时不需要运行。构建（scripts/build.mjs）会检查页面里有没有子集没收的字，有就报错并提示运行本脚本。
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import subsetFont from 'subset-font';
import { hanIn } from './han.mjs';

// 固定在 notofonts/noto-cjk 的 Sans2.004 标签上，升级时同时换掉地址和校验值
const FONT_URL = 'https://raw.githubusercontent.com/notofonts/noto-cjk/Sans2.004/Sans/Variable/OTF/Subset/NotoSansSC-VF.otf';
const FONT_SHA256 = 'd13ed01ec8aa45d6178999b648e96fb92150683e9f8e2a581f2acf208dcbe44b';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cacheFile = path.join(root, 'node_modules', '.cache', 'tonyxyz-site', 'NotoSansSC-VF.otf');
const outDir = path.join(root, 'src', 'assets', 'fonts');
const srcDir = path.join(root, 'src');

// 日期格式化（Intl）在运行时才生成「年」「月」，源码里扫不到，固定收进来
const EXTRA = '年月日';
// 会产出页面文字的源文件；seal-path.json 是字形轮廓数据，里面没有文字
const TEXT_EXT = new Set(['.astro', '.ts', '.md', '.css', '.mjs']);

const args = process.argv.slice(2).filter((a) => a !== '--');

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const file = path.join(dir, name);
    return statSync(file).isDirectory() ? walk(file) : [file];
  });
}

/** 去掉注释：注释里的字不会出现在页面上，不该占字体体积 */
function stripComments(text, ext) {
  return text
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(ext === '.md' ? /$^/ : /^[ \t]*\/\/.*$/gm, ' ');
}

async function loadFont() {
  const given = args[0];
  if (given) return readFileSync(path.resolve(given));

  if (!existsSync(cacheFile)) {
    console.log(`下载完整字体：${FONT_URL}`);
    const res = await fetch(FONT_URL);
    if (!res.ok) throw new Error(`下载失败：HTTP ${res.status}`);
    mkdirSync(path.dirname(cacheFile), { recursive: true });
    writeFileSync(cacheFile, Buffer.from(await res.arrayBuffer()));
  }
  const data = readFileSync(cacheFile);
  const sha = createHash('sha256').update(data).digest('hex');
  if (sha !== FONT_SHA256) {
    throw new Error(`缓存里的字体校验不符（${sha.slice(0, 12)}…），删除 ${cacheFile} 后重试`);
  }
  return data;
}

const chars = new Set(EXTRA);
for (const file of walk(srcDir)) {
  if (!TEXT_EXT.has(path.extname(file))) continue;
  for (const ch of hanIn(stripComments(readFileSync(file, 'utf8'), path.extname(file)))) chars.add(ch);
}

const font = await loadFont();
const text = [...chars].sort().join('');
const woff2 = await subsetFont(font, text, { targetFormat: 'woff2' });

mkdirSync(outDir, { recursive: true });
writeFileSync(path.join(outDir, 'noto-sans-sc-subset.woff2'), woff2);
writeFileSync(path.join(outDir, 'chars.txt'), text);
console.log(`已写入 ${chars.size} 个字，字体子集 ${(woff2.length / 1024).toFixed(0)} KB → src/assets/fonts/`);
