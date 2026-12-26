import { getCollection, type CollectionEntry } from 'astro:content';
import reposJson from '../data/repos.json';
import { CATEGORIES, PROJECTS, type Category, type ProjectFacts } from '../data/projects';
import { monthYear } from './format';
import { locale } from './locale';

export type ProjectEntry = CollectionEntry<'projects'>;

const repos: Record<string, { repo: string; version?: string; pushedAt?: string }> = reposJson;

export interface Project extends ProjectFacts {
  text: ProjectEntry;
  /** 最新 Release 的 tag（如 v0.8.2），来自 src/data/repos.json（pnpm sync:repos 刷新）；没有 Release 的项目没有这一项 */
  version?: string;
  /** 「Dec 2026」/「2026年12月」，来自 src/data/repos.json（pnpm sync:repos 刷新） */
  updated?: string;
}

let cache: Promise<Project[]> | undefined;

/** 当前语言下的全部项目，顺序与 src/data/projects.ts 一致；缺任何一份文案都会在构建期报错 */
function loadAll(): Promise<Project[]> {
  cache ??= (async () => {
    const entries = await getCollection('projects', ({ data }) => data.lang === locale);
    const bySlug = new Map(entries.map((entry) => [entry.id.split('/')[0], entry]));

    return PROJECTS.map((facts) => {
      const text = bySlug.get(facts.slug);
      if (!text) {
        throw new Error(`缺少 ${facts.slug} 的 ${locale} 文案：src/content/projects/${facts.slug}/${locale}.md`);
      }
      const entry = repos[facts.slug];
      const pushedAt = entry?.pushedAt;
      return { ...facts, text, version: entry?.version, updated: pushedAt ? monthYear(pushedAt) : undefined };
    });
  })();
  return cache;
}

/** 当前语言下的全部项目，顺序与 src/data/projects.ts 一致 */
export async function getAll(): Promise<Project[]> {
  return loadAll();
}

/** 按分类分组，组内按 order 排 */
export async function getByCategory(): Promise<Array<{ category: Category; projects: Project[] }>> {
  const all = await loadAll();
  return CATEGORIES.map((category) => ({
    category,
    projects: all.filter((project) => project.category === category).sort((a, b) => a.order - b.order),
  }));
}

export async function getProject(slug: string): Promise<Project | undefined> {
  const all = await loadAll();
  return all.find((project) => project.slug === slug);
}

/** 详情页底部「上一个 / 下一个」用的线性顺序：按分类与 order */
export async function getNeighbors(slug: string): Promise<{ previous?: Project; next?: Project }> {
  const groups = await getByCategory();
  const linear = groups.flatMap((group) => group.projects);
  const index = linear.findIndex((project) => project.slug === slug);
  if (index === -1) return {};
  return { previous: linear[index - 1], next: linear[index + 1] };
}
