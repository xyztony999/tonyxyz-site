// 从 GitHub 拉取各仓库的最近推送时间和最新 Release 的版本号，写回 src/data/repos.json。
// 站点构建只读这个文件、不联网，所以离线也能构建；想刷新版本号和「最近更新」时跑一次：
//   pnpm sync:repos                      匿名访问每小时 60 次，这里的仓库数量足够
//   GITHUB_TOKEN=xxx pnpm sync:repos     可选，提高限额
//
// version 取 GitHub 上最新 Release 的 tag：草稿和预发布不算，所以 TinyPost 的草稿 Release 不会被选中。
// 没有 Release 的仓库（Web 应用、还没发过版的）不写 version，详情页就不显示版本这一行。
import { readFile, writeFile } from 'node:fs/promises';

const file = new URL('../src/data/repos.json', import.meta.url);
const repos = JSON.parse(await readFile(file, 'utf8'));
const token = process.env.GITHUB_TOKEN;
const entries = Object.entries(repos);

function github(path) {
  return fetch(`https://api.github.com/${path}`, {
    headers: {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'tonyxyz-site',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
}

for (const [slug, entry] of entries) {
  try {
    const res = await github(`repos/${entry.repo}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    entry.pushedAt = data.pushed_at;
    console.log(`  ${slug.padEnd(18)} ${data.pushed_at}`);
  } catch (error) {
    console.warn(`  ! ${slug.padEnd(18)} ${entry.repo}: ${error.message}，保留旧值`);
  }

  try {
    const res = await github(`repos/${entry.repo}/releases/latest`);
    if (res.status === 404) {
      delete entry.version;
      console.log(`  ${''.padEnd(18)} 没有 Release`);
    } else {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      entry.version = data.tag_name;
      console.log(`  ${''.padEnd(18)} ${data.tag_name}`);
    }
  } catch (error) {
    console.warn(`  ! ${slug.padEnd(18)} ${entry.repo} 的 Release: ${error.message}，保留旧值`);
  }
}

await writeFile(file, JSON.stringify(repos, null, 2) + '\n');
console.log(`\n已写入 src/data/repos.json（${entries.length} 个仓库）`);
