// 中文网页字体子集的公共部分：哪些码位算中文，以及怎么找出字体没收的字。
// 子集本身由 scripts/build-fonts.mjs 生成，收录的字记在 src/assets/fonts/chars.txt。
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const charsFile = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../src/assets/fonts/chars.txt');

/** 由中文网页字体提供的码位：汉字、中文标点、全角符号。拉丁文字与通用标点（引号、破折号、省略号）由 Golos Text 提供。 */
export function isHan(cp) {
  return (
    (cp >= 0x2e80 && cp <= 0x2eff) || // CJK 部首补充
    (cp >= 0x3000 && cp <= 0x303f) || // CJK 符号和标点：、。「」《》
    (cp >= 0x3400 && cp <= 0x4dbf) || // 扩展 A
    (cp >= 0x4e00 && cp <= 0x9fff) || // 基本区
    (cp >= 0xf900 && cp <= 0xfaff) || // 兼容表意文字
    (cp >= 0xfe30 && cp <= 0xfe4f) || // 兼容竖排形式
    (cp >= 0xff00 && cp <= 0xffef) // 全角标点：，：；？！（）
  );
}

/** 一段文字里出现的全部中文字符（去重） */
export function hanIn(text) {
  const found = new Set();
  for (const ch of text) {
    if (isHan(ch.codePointAt(0))) found.add(ch);
  }
  return found;
}

/** 字体子集收录的字；子集还没生成时返回 undefined */
export function loadFontChars() {
  try {
    return new Set(readFileSync(charsFile, 'utf8'));
  } catch {
    return undefined;
  }
}

/** 页面 HTML 里会显示出来的中文字符：去掉脚本、样式和注释再找 */
export function hanInHtml(html) {
  return hanIn(
    html
      .replace(/<script[\s\S]*?<\/script>/g, ' ')
      .replace(/<style[\s\S]*?<\/style>/g, ' ')
      .replace(/<!--[\s\S]*?-->/g, ' '),
  );
}
