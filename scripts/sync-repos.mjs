// 从 GitHub 拉取各仓库的最近推送时间，写回 src/data/repos.json。
// 站点构建只读这个文件、不联网，所以离线也能构建；想刷新项目页上的「最近更新」时跑一次：
//   pnpm sync:repos                      匿名访问每小时 60 次，这里的仓库数量足够
//   GITHUB_TOKEN=xxx pnpm sync:repos     可选，提高限额
import { readFile, writeFile } from 'node:fs/promises';

const file = new URL('../src/data/repos.json', import.meta.url);
const repos = JSON.parse(await readFile(file, 'utf8'));
const token = process.env.GITHUB_TOKEN;
const entries = Object.entries(repos);

for (const [slug, entry] of entries) {
  try {
    const res = await fetch(`https://api.github.com/repos/${entry.repo}`, {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'tonyxyz-site',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    entry.pushedAt = data.pushed_at;
    console.log(`  ${slug.padEnd(18)} ${data.pushed_at}`);
  } catch (error) {
    console.warn(`  ! ${slug.padRight(18)} ${entry.repo}: ${error.message}，保留旧值`);
  }
}

await writeFile(file, JSON.stringify(repos, null, 2) + '\n');
console.log(`\n已写入 src/data/repos.json（${entries.length} 个仓库）`);
