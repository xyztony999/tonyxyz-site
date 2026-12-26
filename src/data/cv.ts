import type { Locale } from '../config/site';

/** 一段工作 / 实习经历。日期沿用简历的写法：YYYY.MM */
export interface Role {
  id: string;
  org: string;
  /** 机构的补充说明，例如课程项目的背景 */
  note?: string;
  title: string;
  start: string;
  end: string;
  location?: string;
  points: string[];
}

export interface School {
  school: string;
  degree: string;
  start: string;
  end: string;
  location: string;
  link: string;
  points: string[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface CV {
  roles: Role[];
  schools: School[];
  skills: SkillGroup[];
}

export const cv: Record<Locale, CV> = {
  en: {
    roles: [
      {
        id: 'greatwall',
        // 英文名按字面直译，后面括注中文原名，方便核对
        org: 'Beijing Great Wall E-Commerce Co., Ltd. (北京长城电子商务有限公司)',
        title: 'Assistant Java Engineer',
        start: '2026.05',
        end: '2026.09',
        location: 'Beijing',
        points: [
          'Built front-end and back-end modules for the company’s own products and for client projects: requirement alignment, API implementation, unit tests, integration and release in Java; business pages in Vue.',
          'Delivered reusable, maintainable code, and took part in performance tuning, production incident triage and defect fixes.',
          'Explored AI tooling across the whole project lifecycle on my own initiative (requirements documents, database design, technology selection, development and test verification) and turned what worked into reusable practice for the team.',
          'Worked on hard technical problems and trials of new technology under the guidance of senior engineers.',
        ],
      },
      {
        id: 'kulaa',
        org: 'Kulaa',
        note: 'Product owner in a Master’s team project (COMP90082, University of Melbourne) building a restaurant management portal',
        title: 'Product Owner',
        start: '2025.08',
        end: '2025.11',
        location: 'Melbourne',
        points: [
          'Led MVP scope and feature priorities; broke user journeys and business goals into user stories, built the product backlog and defined acceptance criteria.',
          'Coordinated design, development and testing sprint by sprint: task breakdown and dependency management, stand-ups and sprint reviews, and acceptance of what was delivered.',
        ],
      },
      {
        id: 'focus-bear',
        org: 'Focus Bear',
        title: 'Automation Test Engineer, intern',
        start: '2024.11',
        end: '2025.03',
        location: 'Remote',
        points: [
          'Designed and delivered a mobile automation test framework with the QA team, standardising how mobile test scenarios are written.',
          'Wrote 10+ test suites covering 100% of the core business modules on mobile, and 10+ automation scripts that removed the run-to-run drift of manual testing, giving regression and release checks a stable base.',
        ],
      },
      {
        id: 'sls',
        org: 'Smart Label Solutions',
        title: 'Software Developer, intern',
        start: '2024.01',
        end: '2024.04',
        points: [
          'Built the lookup_product product query service end to end in FastAPI: a local MySQL cache, BarcodeLookup and UPCItemDB as fallback sources, and one error-handling path that keeps the service up when upstream APIs rate-limit or fail.',
          'Designed the barcode normalisation and ISBN exclusion rules, so malformed requests are rejected before they reach the data layer.',
        ],
      },
      {
        // 这一段不在简历里，来自旧个人站（英文原文照搬，只把动名词改成了过去式）；结束时间由本人确认
        id: 'china-telecom',
        org: 'China Telecom (Canada)',
        title: 'Business Development Specialist, intern (hybrid)',
        start: '2023.05',
        end: '2025.07',
        location: 'Canada',
        points: [
          'Assisted the regional manager in promoting CTA’s mobile business on local campuses and in local Chinese communities.',
          'Built strategic relationships with Chinese student organizations.',
          'Assisted regional managers in promoting, planning and executing on- and off-campus events.',
          'Increased brand awareness through unique promotions, and networked with peers on and offline.',
        ],
      },
      {
        id: 'zshield',
        org: 'Zshield (北京志翔科技)',
        title: 'Technical Support Intern',
        start: '2022.06',
        end: '2022.08',
        location: 'Beijing',
        points: [
          'Ran full installation tests and side-by-side comparisons on several core competitor products, tested every functional module of the product and wrote up defect analysis reports.',
        ],
      },
    ],
    schools: [
      {
        school: 'The University of Melbourne',
        degree: 'Master of Information Technology (Computing)',
        start: '2024.07',
        end: '2025.12',
        location: 'Melbourne',
        link: 'https://www.unimelb.edu.au',
        points: ['Coursework: distributed systems, machine learning, cybersecurity, mobile device application development, data structures and algorithms.'],
      },
      {
        school: 'University of Ottawa',
        degree: 'BSc (Honours) in Computer Science, minor in Management',
        start: '2020.09',
        end: '2024.05',
        location: 'Ottawa',
        link: 'https://www.uottawa.ca',
        points: [
          'GPA 7.87 / 10. uOttawa Merit Scholarship, 2022.',
          'Coursework: operating systems, database systems, computer networks, software engineering, computer architecture.',
        ],
      },
    ],
    skills: [
      { label: 'Languages', items: ['Java (primary)', 'Python', 'JavaScript', 'TypeScript', 'Go', 'C#'] },
      {
        label: 'Backend',
        items: ['Spring Boot', 'FastAPI', 'RESTful API design', 'MySQL schema design and SQL tuning', 'PostgreSQL', 'MongoDB', 'Redis'],
      },
      {
        label: 'Front-end and testing',
        items: ['React', 'Vue', 'Mobile automation test frameworks', 'Test suites and regression cases', 'Playwright'],
      },
      {
        label: 'Engineering practice',
        items: ['Git', 'Agile (Scrum, user stories, sprint planning)', 'GitHub Actions', 'Docker', 'Nginx and systemd deployment'],
      },
      {
        label: 'AI engineering',
        items: [
          'LLM-assisted development workflows (requirements documents, database schema design, code generation and test verification)',
          'MCP servers',
          'Cloudflare Workers',
        ],
      },
    ],
  },
  zh: {
    roles: [
      {
        id: 'greatwall',
        org: '北京长城电子商务有限公司',
        title: 'Java 开发助理工程师',
        start: '2026.05',
        end: '2026.09',
        location: '北京',
        points: [
          '参与公司产品及客户项目的前后端功能模块开发：后端基于 Java 完成需求对齐、接口编码、单元测试与集成上线，前端基于 Vue 参与业务功能页面开发，交付高复用、可维护的业务代码。',
          '参与系统性能优化、线上故障排查与缺陷修复。',
          '独立探索 AI 工具在项目全流程的落地应用，覆盖需求文档、数据库设计、技术选型、开发与测试校验，为团队沉淀可复用的 AI 辅助开发经验。',
          '在资深工程师指导下参与技术难点攻关与新技术调研试点。',
        ],
      },
      {
        id: 'kulaa',
        org: 'Kulaa',
        note: '硕士期间团队项目（墨尔本大学 COMP90082），餐厅管理后台',
        title: '产品负责人',
        start: '2025.08',
        end: '2025.11',
        location: '墨尔本',
        points: [
          '主导 MVP 开发范围规划与功能优先级制定，基于用户旅程与业务目标拆解用户故事，构建 Product Backlog 并定义验收标准。',
          '协调设计、开发、测试团队推进迭代，负责任务拆解与依赖管理，主持站会与 Sprint Review，并负责验收交付成果。',
        ],
      },
      {
        id: 'focus-bear',
        org: 'Focus Bear',
        title: '自动化测试工程师（实习）',
        start: '2024.11',
        end: '2025.03',
        location: '远程',
        points: [
          '与 QA 团队协同设计并落地移动平台自动化测试框架，支撑移动端测试场景标准化。',
          '独立完成 10 余套测试套件开发，实现移动端核心业务功能模块 100% 覆盖；编写并迭代 10 余个自动化测试脚本，解决手动测试场景下的用例执行偏差问题，为回归测试与版本验证提供稳定支撑。',
        ],
      },
      {
        id: 'sls',
        org: 'Smart Label Solutions',
        title: '软件开发工程师（实习）',
        start: '2024.01',
        end: '2024.04',
        points: [
          '参与端到端 FastAPI 商品查询服务（lookup_product）搭建：完成本地 MySQL 缓存集成，对接 BarcodeLookup / UPCItemDB 作为备用数据源，搭建统一错误处理机制，在上游 API 限流或故障场景下保障服务稳定性。',
          '参与设计条码标准化与 ISBN 排除校验规则，在畸形请求抵达数据层前完成拦截，减少无效数据查询请求。',
        ],
      },
      {
        // 这一段不在简历里，来自旧个人站，中文是按旧站英文原文翻译的；结束时间由本人确认
        id: 'china-telecom',
        org: '中国电信（加拿大）',
        title: '商务拓展实习生（混合办公）',
        start: '2023.05',
        end: '2025.07',
        location: '加拿大',
        points: [
          '协助区域经理在本地校园和华人社区推广 CTA 的移动业务。',
          '与中国学生组织建立合作关系。',
          '协助区域经理策划并执行校内校外的活动。',
          '通过有特色的推广活动提升品牌认知度，并在网上和线下与同行建立联系。',
        ],
      },
      {
        id: 'zshield',
        org: '北京志翔科技股份有限公司',
        title: '技术支持部实习生',
        start: '2022.06',
        end: '2022.08',
        location: '北京',
        points: ['完成多款核心竞品的全流程安装测试与对比分析，执行产品全功能模块测试并提交缺陷分析报告。'],
      },
    ],
    schools: [
      {
        school: '墨尔本大学',
        degree: '信息技术硕士（计算机方向）',
        start: '2024.07',
        end: '2025.12',
        location: '墨尔本',
        link: 'https://www.unimelb.edu.au',
        points: ['主修：分布式系统、机器学习、网络安全、移动设备应用开发、数据结构与算法。'],
      },
      {
        school: '渥太华大学',
        degree: '计算机科学荣誉本科（辅修管理学）',
        start: '2020.09',
        end: '2024.05',
        location: '渥太华',
        link: 'https://www.uottawa.ca',
        points: [
          'GPA 7.87 / 10，2022 年获 uOttawa Merit Scholarship。',
          '主修：操作系统、数据库系统、计算机网络、软件工程、计算机组成原理。',
        ],
      },
    ],
    skills: [
      { label: '编程语言', items: ['Java（主力）', 'Python', 'JavaScript', 'TypeScript', 'Go', 'C#'] },
      {
        label: '后端开发',
        items: ['Spring Boot', 'FastAPI', 'RESTful API 设计', 'MySQL 数据库设计与 SQL 优化', 'PostgreSQL', 'MongoDB', 'Redis'],
      },
      { label: '前端与测试', items: ['React', 'Vue', '移动端自动化测试框架', '测试套件与回归测试用例', 'Playwright'] },
      { label: '工程实践', items: ['Git', '敏捷开发（Scrum / 用户故事 / Sprint 规划）', 'GitHub Actions', 'Docker', 'Nginx 与 systemd 部署'] },
      {
        label: 'AI 工程化',
        items: ['大模型辅助开发工作流（需求文档生成、数据库结构设计、代码生成与测试校验）', 'MCP 服务', 'Cloudflare Workers'],
      },
    ],
  },
};
