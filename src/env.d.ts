declare namespace NodeJS {
  interface ProcessEnv {
    /** 构建哪种语言版本：en（默认）或 zh */
    SITE_LOCALE?: 'en' | 'zh';
  }
}
