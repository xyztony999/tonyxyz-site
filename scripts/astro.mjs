// 以指定语言运行本地安装的 Astro CLI。CLI 入口以 astro 包的 package.json 为准，不写死路径。
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function astroBin() {
  const pkg = JSON.parse(readFileSync(path.join(root, 'node_modules/astro/package.json'), 'utf8'));
  const bin = typeof pkg.bin === 'string' ? pkg.bin : pkg.bin.astro;
  return path.join(root, 'node_modules/astro', bin);
}

/** 返回进程退出码；语言通过 SITE_LOCALE 传给 astro.config 与页面 */
export function runAstro(locale, args) {
  const result = spawnSync(process.execPath, [astroBin(), ...args], {
    cwd: root,
    stdio: 'inherit',
    env: { ...process.env, SITE_LOCALE: locale },
  });
  return result.status ?? 1;
}
