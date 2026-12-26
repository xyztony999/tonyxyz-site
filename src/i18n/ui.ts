import type { Category } from '../data/projects';
import type { Locale } from '../config/site';

/**
 * 界面文案。两种语言必须逐项对齐（类型相同），少一项 astro check 就会报错。
 * 这里只放导航、按钮、标签这类界面用词和页面的一句话描述；
 * 项目的一句话介绍照抄各项目自己的 README（src/data/projects.ts），简历内容在 src/data/cv.ts。
 */
export interface UI {
  nav: { projects: string; experience: string; skip: string };
  actions: { theme: string; github: string; seal: string };
  /** 首页名片块：四行参数，标签和值各一项。职业与地点和站点标题、简历里当前工作的地点一致 */
  home: { roleLabel: string; role: string; locationLabel: string; location: string; emailLabel: string; githubLabel: string };
  projects: {
    title: string;
    description: string;
    categories: Record<Category, string>;
    table: { name: string; description: string; stack: string };
    website: string;
    repo: string;
    mirror: string;
    quickStart: string;
    highlights: string;
    back: string;
    previous: string;
    next: string;
    spec: { stack: string; platforms: string; license: string; release: string; updated: string; repository: string };
  };
  cv: { title: string; description: string; work: string; education: string; skills: string };
  notFound: { title: string; home: string; projects: string };
  copy: { label: string; done: string };
}

export const ui: Record<Locale, UI> = {
  en: {
    nav: { projects: 'Projects', experience: 'Experience', skip: 'Skip to content' },
    actions: { theme: 'Switch between light and dark theme', github: 'GitHub profile', seal: 'Seal mark with the character 张' },
    home: { roleLabel: 'Role', role: 'Software engineer', locationLabel: 'Based in', location: 'Beijing', emailLabel: 'Email', githubLabel: 'GitHub' },
    projects: {
      title: 'Projects',
      description: 'Projects by Xinyi Zhang',
      categories: { desktop: 'Desktop tools', server: 'Server and self-hosted', ai: 'AI workflows', web: 'Web and devices' },
      table: { name: 'Project', description: 'Description', stack: 'Stack' },
      website: 'Website',
      repo: 'GitHub',
      mirror: 'Gitee mirror',
      quickStart: 'Quick start',
      highlights: 'Features',
      back: 'All projects',
      previous: 'Previous',
      next: 'Next',
      spec: {
        stack: 'Built with',
        platforms: 'Runs on',
        license: 'License',
        release: 'Release',
        updated: 'Updated',
        repository: 'Repository',
      },
    },
    cv: {
      title: 'Experience',
      description: 'Work experience and education of Xinyi Zhang',
      work: 'Work',
      education: 'Education',
      skills: 'Skills',
    },
    notFound: { title: 'This page isn’t here.', home: 'Home', projects: 'Projects' },
    copy: { label: 'Copy', done: 'Copied' },
  },
  zh: {
    nav: { projects: '项目', experience: '经历', skip: '跳到正文' },
    actions: { theme: '切换明暗主题', github: 'GitHub 主页', seal: '「张」字印章' },
    home: { roleLabel: '职业', role: '软件开发工程师', locationLabel: '所在地', location: '北京', emailLabel: '邮箱', githubLabel: 'GitHub' },
    projects: {
      title: '项目',
      description: '张心一的个人项目',
      categories: { desktop: '桌面工具', server: '服务端与自托管', ai: 'AI 工作流', web: '网页与设备' },
      table: { name: '名称', description: '说明', stack: '技术栈' },
      website: '在线站点',
      repo: 'GitHub',
      mirror: 'Gitee 镜像',
      quickStart: '快速上手',
      highlights: '功能',
      back: '全部项目',
      previous: '上一个',
      next: '下一个',
      spec: {
        stack: '技术栈',
        platforms: '运行环境',
        license: '许可证',
        release: '当前版本',
        updated: '最近更新',
        repository: '仓库',
      },
    },
    cv: { title: '经历', description: '张心一的工作经历与教育背景', work: '工作', education: '教育', skills: '技能' },
    notFound: { title: '找不到这个页面。', home: '首页', projects: '项目' },
    copy: { label: '复制', done: '已复制' },
  },
};
