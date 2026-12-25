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
  /** 本版部署在哪，写在页脚 */
  hostedOn: string;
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
    hostedOn: 'Cloudflare Pages',
    title: 'Xinyi Zhang — Software engineer and toolmaker',
    description:
      'Xinyi Zhang is a software engineer in Beijing who builds local-first developer tools: Dougong, TinyPost, DevToolbox, DebateTimer and more. All open source.',
  },
  zh: {
    code: 'zh',
    lang: 'zh-CN',
    hreflang: 'zh-Hans',
    switchLabel: 'English',
    url: 'https://tonyxyz.cn',
    hostedOn: '阿里云 ECS',
    title: '张心一 — 软件开发工程师',
    description:
      '张心一，坐标北京的软件开发工程师，业余造开发者工具：斗拱、TinyPost、DevToolbox、辩论计时器等，全部开源。',
  },
};

export const PERSON = {
  nameEn: 'Xinyi Zhang',
  nameZh: '张心一',
  email: 'zhangxinyi1230@163.com',
  github: 'https://github.com/xyztony999',
  gitee: 'https://gitee.com/xyztony999',
  linkedin: 'https://www.linkedin.com/in/tonyxyz',
} as const;
