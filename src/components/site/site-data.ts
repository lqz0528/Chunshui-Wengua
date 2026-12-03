/** 语言列表（服务端/客户端共用的纯数据，不要放进 "use client" 文件里） */
export const LANGS = [
  { code: "zh", label: "简体中文", short: "简", href: "/" },
  { code: "zh-Hant", label: "繁體中文", short: "繁", href: "/zh-Hant" },
  { code: "en", label: "English", short: "EN", href: "/en" },
  { code: "ja", label: "日本語", short: "日", href: "/ja" },
  { code: "de", label: "Deutsch", short: "DE", href: "/de" },
  { code: "ko", label: "한국어", short: "한", href: "/ko" },
  { code: "ru", label: "Русский", short: "RU", href: "/ru" },
  { code: "fr", label: "Français", short: "FR", href: "/fr" },
  { code: "ar", label: "العربية", short: "ع", href: "/ar" },
] as const;
