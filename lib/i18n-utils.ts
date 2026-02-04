/**
 * i18n 工具函数
 * 处理字符串的自动回落
 */

type LocalizedString = string | { zh: string; en: string };
type LocalizedArray = string[] | { zh: string[]; en: string[] };

/**
 * 获取本地化字符串
 * 如果是对象则返回对应语言，否则直接返回字符串
 */
export function getLocalizedString(
  value: LocalizedString | undefined,
  locale: 'en' | 'zh'
): string {
  if (!value) return '';
  if (typeof value === 'string') return value;
  return value[locale] || value.en || '';
}

/**
 * 获取本地化数组
 * 如果是对象则返回对应语言的数组，否则直接返回数组
 */
export function getLocalizedArray(
  value: LocalizedArray | undefined,
  locale: 'en' | 'zh'
): string[] {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  return value[locale] || value.en || [];
}
