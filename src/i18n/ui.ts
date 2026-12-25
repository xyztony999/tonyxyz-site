import type { Category } from '../data/projects';
import type { Locale } from '../config/site';

/** 界面与页面文案。两种语言必须逐项对齐（类型相同），少一项 astro check 就会报错。 */
export interface UI {
  nav: { projects: string; experience: string; about: string; skip: string };
  actions: { theme: string; github: string; seal: string };
  home: {
    headline: string;
    intro: string;
    ctaProjects: string;
    ctaEmail: string;
    selectedTitle: string;
    allProjects: (n: number) => string;
    experienceTitle: string;
    experienceAll: string;
    beyondTitle: string;
    beyondText: string;
    beyondMore: string;
  };
  projects: {
    title: string;
    lead: string;
    categories: Record<Category, string>;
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
  cv: { title: string; lead: string; work: string; education: string; skills: string };
  about: {
    title: string;
    paragraphs: string[];
    beyondTitle: string;
    beyond: string[];
    contactTitle: string;
    contactText: string;
  };
  footer: { hosted: string; otherEdition: string };
  notFound: { title: string; text: string; home: string; projects: string };
  copy: { label: string; done: string };
}

export const ui: Record<Locale, UI> = {
  en: {
    nav: { projects: 'Projects', experience: 'Experience', about: 'About', skip: 'Skip to content' },
    actions: { theme: 'Switch between light and dark theme', github: 'GitHub profile', seal: 'Seal mark with the character 张' },
    home: {
      headline: 'Software engineer in Beijing, building small, self-contained tools for developers.',
      intro:
        'Java backend by training, toolmaker by habit. I make local-first desktop utilities, single-binary server panels and the workflow engine that helps AI coding agents ship real projects. Everything on this site is open source.',
      ctaProjects: 'See the projects',
      ctaEmail: 'Email me',
      selectedTitle: 'Selected work',
      allProjects: (n) => `All ${n} projects`,
      experienceTitle: 'Experience',
      experienceAll: 'Full experience',
      beyondTitle: 'Beyond the code',
      beyondText:
        'At the University of Ottawa I ran media for the Chinese Students’ Association and for the Mandarin Debate Club. The club needed a timer, and that became DebateTimer.',
      beyondMore: 'About me',
    },
    projects: {
      title: 'Projects',
      lead: 'Everything I build and maintain in my own time. Each entry links to its source; the ones with a public site say so.',
      categories: { desktop: 'Desktop tools', server: 'Server and self-hosted', ai: 'AI workflows', web: 'Web and devices' },
      website: 'Website',
      repo: 'GitHub',
      mirror: 'Gitee mirror',
      quickStart: 'Quick start',
      highlights: 'What it does',
      back: 'All projects',
      previous: 'Previous',
      next: 'Next',
      spec: {
        stack: 'Built with',
        platforms: 'Runs on',
        license: 'License',
        release: 'Release',
        updated: 'Last update',
        repository: 'Repository',
      },
    },
    cv: {
      title: 'Experience',
      lead: 'Where I have worked and what I studied. For the things I build in my own time, see the projects.',
      work: 'Work',
      education: 'Education',
      skills: 'Skills',
    },
    about: {
      title: 'About',
      paragraphs: [
        'I’m Xinyi Zhang (张心一), and I go by Tony. I’m from Beijing. I did a BSc in computer science at the University of Ottawa and a Master of Information Technology at the University of Melbourne, then came back to Beijing to write Java for a living.',
        'Outside work I build developer tools; twelve of them are on this site. They take different shapes (WinUI 3 and Avalonia desktop apps, Go binaries, Flask and FastAPI services, a React web app, an MCP server), but they share a few commitments: data stays on your machine, nothing phones home, installation is one file or one line, and the tool fits the environment you already have instead of replacing it.',
        'I build with AI coding agents, and I care about how they work as much as about what they produce. AI Project Engine is my answer: a requirement → design → code → verify pipeline with gates, which I use on my own repositories and keep refining as agents change.',
      ],
      beyondTitle: 'Beyond the code',
      beyond: [
        'At uOttawa I was media director of the Chinese Students’ Association, where I ran a WeChat account with more than 10,000 followers, and of the Mandarin Debate Club.',
        'The debate club needed a timer for its matches. That became DebateTimer, the earliest of the projects on this site.',
      ],
      contactTitle: 'Get in touch',
      contactText: 'Email is the best way to reach me, about the projects or anything else.',
    },
    footer: {
      hosted: 'This edition is hosted on Cloudflare Pages.',
      otherEdition: 'The Chinese edition lives at tonyxyz.cn.',
    },
    notFound: {
      title: 'This page isn’t here.',
      text: 'The address may have changed. The projects list and the home page are good places to start again.',
      home: 'Home',
      projects: 'Projects',
    },
    copy: { label: 'Copy', done: 'Copied' },
  },
  zh: {
    nav: { projects: '项目', experience: '经历', about: '关于', skip: '跳到正文' },
    actions: { theme: '切换明暗主题', github: 'GitHub 主页', seal: '「张」字印章' },
    home: {
      headline: '软件开发工程师，坐标北京，为开发者做一些小而自洽的工具。',
      intro:
        '科班出身，Java 后端是主业，写工具是习惯：本地优先的桌面小工具、单个二进制就能跑的服务器面板，以及帮 AI 编码代理把项目真正交付出来的工作流引擎。这里的每一个项目都开源。',
      ctaProjects: '看项目',
      ctaEmail: '给我写信',
      selectedTitle: '精选项目',
      allProjects: (n) => `全部 ${n} 个项目`,
      experienceTitle: '经历',
      experienceAll: '完整经历',
      beyondTitle: '代码之外',
      beyondText: '在渥太华大学给中国学生会和华语辩论社做过媒体部长。辩论社需要计时器，于是有了 DebateTimer。',
      beyondMore: '关于我',
    },
    projects: {
      title: '项目',
      lead: '业余在做和维护的全部项目。每个条目都能进到源码仓库，有公开站点的会单独标出。',
      categories: { desktop: '桌面工具', server: '服务端与自托管', ai: 'AI 工作流', web: '网页与设备' },
      website: '在线站点',
      repo: 'GitHub',
      mirror: 'Gitee 镜像',
      quickStart: '快速上手',
      highlights: '它能做什么',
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
    cv: { title: '经历', lead: '工作与教育经历。业余在做的东西请看项目页。', work: '工作', education: '教育', skills: '技能' },
    about: {
      title: '关于',
      paragraphs: [
        '我是张心一，也可以叫我 Tony。北京人，在渥太华大学读的计算机本科，在墨尔本大学读的信息技术硕士，毕业后回到北京写 Java。',
        '工作之外我在做开发者工具，本站收录了十二个。形态各不相同：WinUI 3 和 Avalonia 的桌面应用、Go 写的单文件服务、Flask 和 FastAPI 的后端、一个 React 网页应用、一个 MCP 服务。但有几件事是一致的：数据留在你自己的机器上，不上报任何东西，安装只有一个文件或一行命令，并且去适配你现有的环境，而不是让你重装。',
        '我用 AI 编码代理写代码，也在意它怎么工作，而不只是写出了什么。AI Project Engine 就是我的答案：一条带评审关卡的「需求 → 设计 → 代码 → 验证」流水线。我自己的仓库都在用它，并且随着代理的迭代持续打磨。',
      ],
      beyondTitle: '代码之外',
      beyond: [
        '在渥太华大学，我是中国学生会的媒体部长，运营着一个一万多人关注的公众号，也是华语辩论社的媒体部长。',
        '辩论社打比赛需要计时器，于是有了 DebateTimer。它是本站最早开始的项目。',
      ],
      contactTitle: '联系我',
      contactText: '想聊项目，或者有别的事，发邮件最方便。',
    },
    footer: { hosted: '本站部署在阿里云 ECS。', otherEdition: '英文版在 tonyxyz.com。' },
    notFound: {
      title: '找不到这个页面。',
      text: '地址可能变了，可以从项目列表或首页重新开始。',
      home: '首页',
      projects: '项目',
    },
    copy: { label: '复制', done: '已复制' },
  },
};
