export type Locale = 'en' | 'zh';

export interface LocaleMeta {
  code: Locale;
  /** 写进 <html lang> */
  lang: string;
  /** hreflang 用的语言标记 */
  hreflang: string;
  /** 语言切换入口上显示的文字，用目标语言自己写 */
  switchLabel: string;
  /** 这一版的正式域名（不带末尾斜杠） */
  url: string;
  title: string;
  description: string;
}

export const LOCALES: Record<Locale, LocaleMeta> = {
  en: {
    code: 'en',
    lang: 'en',
    hreflang: 'en',
    switchLabel: '中文',
    url: 'https://www.tonyxyz.com',
    title: 'Xinyi Zhang — Software engineer',
    description: 'Personal website of Xinyi Zhang: projects, work experience and education.',
  },
  zh: {
    code: 'zh',
    lang: 'zh-CN',
    hreflang: 'zh-Hans',
    switchLabel: 'English',
    url: 'https://tonyxyz.cn',
    title: '张心一 — 软件开发工程师',
    description: '张心一的个人网站：项目、工作经历与教育背景。',
  },
};

export const PERSON = {
  nameEn: 'Xinyi Zhang',
  nameZh: '张心一',
  email: 'hi@tonyxyz.com',
  github: 'https://github.com/xyztony999',
  gitee: 'https://gitee.com/xyztony999',
  linkedin: 'https://www.linkedin.com/in/tonyxyz',
} as const;

/**
 * 备案信息。中文版部署在国内，按要求要在首页底部中央位置标明备案编号，并链接到官方查询系统：
 * - ICP 备案号：链接到工信部备案管理系统（见《非经营性互联网信息服务备案管理办法》）。
 * - 公安备案号：链接到全国互联网安全管理服务平台的查询页，放在公安备案图标后面。code 参数是不含
 *   省份简称和「号」字的数字部分，这个格式取自平台自己页面上的写法。
 * 英文版部署在境外，不涉及，所以只有中文版用到。
 */
export const FILING = {
  icp: '京ICP备2026056810号-1',
  icpUrl: 'https://beian.miit.gov.cn/',
  police: '京公网安备11010502062808号',
  policeUrl: 'https://beian.mps.gov.cn/#/query/webSearch?code=11010502062808',
} as const;
