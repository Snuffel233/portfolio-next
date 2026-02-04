import { type Author } from "./author";

export type Post = {
  slug: string;
  title: string;
  date: string;
  coverImage?: string;
  author: Author;
  excerpt: string;
  ogImage: {
    url: string;
  };
  content: string;
  category?: string;
  tags?: string[];
  outdated?: 'always' | 'auto' | 'never'; // 过时提醒控制：always-立刻显示, auto-按规则计算, never-永不显示
  preview?: boolean;
  readingTime: {
    text: string;
  };
};
