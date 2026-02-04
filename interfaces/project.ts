export type Project = {
  id: string;
  name: string | { zh: string; en: string };
  description: string | { zh: string; en: string };
  image: string;
  period: string;
  role: string | { zh: string; en: string };
  responsibilities: string[] | { zh: string[]; en: string[] };
  achievements: string[] | { zh: string[]; en: string[] };
  techStack?: string[]; // 技术栈标签
  content?: string;
  links?: {
    github?: string;
    demo?: string;
    website?: string;
  };
};
