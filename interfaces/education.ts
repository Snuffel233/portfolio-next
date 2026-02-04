export type Education = {
  id: string;
  school: string | { zh: string; en: string };
  logo?: string; // 学校 logo 图片路径
  degree: string | { zh: string; en: string };
  major: string | { zh: string; en: string };
  period: string;
  location: string | { zh: string; en: string };
  gpa?: string;
  description?: string | { zh: string; en: string };
  isCurrent?: boolean; // 是否为当前在读
};
