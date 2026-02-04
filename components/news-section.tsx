"use client";

import { NewsItem } from "@/interfaces/news";
import { Project } from "@/interfaces/project";
import { Award } from "@/interfaces/award";
import { Publication } from "@/interfaces/publication";
import { Post } from "@/interfaces/post";
import { getLocalizedString } from "@/lib/i18n-utils";
import { useTranslations } from 'next-intl';
import Link from "next/link";

type NewsSectionProps = {
  news: NewsItem[];
  projects?: Project[];
  awards?: Award[];
  publications?: Publication[];
  posts?: Post[];
  locale: string;
};

export default function NewsSection({ 
  news, 
  projects = [], 
  awards = [], 
  publications = [],
  posts = [],
  locale 
}: NewsSectionProps) {
  const t = useTranslations('home.news');
  const lang = locale as 'en' | 'zh';

  // 根据类型和 refId 获取引用内容的标题
  const getRefTitle = (item: NewsItem) => {
    if (!item.refId) return null;

    switch (item.type) {
      case "project": {
        const project = projects.find(p => p.id === item.refId);
        return project ? getLocalizedString(project.name, lang) : null;
      }
      case "award": {
        const award = awards.find(a => a.id === item.refId);
        return award ? getLocalizedString(award.description, lang) : null;
      }
      case "publication": {
        const pub = publications.find(p => p.id === item.refId);
        return pub ? pub.title : null;
      }
      case "post": {
        const post = posts.find(p => p.slug === item.refId);
        return post ? post.title : null;
      }
      default:
        return null;
    }
  };

  // 根据类型获取图标
  const getIcon = (item: NewsItem) => {
    if (item.icon) return item.icon;
    
    switch (item.type) {
      case "project":
        return "💼";
      case "award":
        return "🏆";
      case "publication":
        return "📚";
      case "post":
        return "✍️";
      default:
        return "📌";
    }
  };

  // 根据类型获取标签文本
  const getTypeLabel = (type: NewsItem['type']) => {
    const labels = {
      en: {
        project: "Project",
        award: "Award",
        publication: "Publication",
        post: "Post",
        custom: "News"
      },
      zh: {
        project: "项目",
        award: "荣誉",
        publication: "论文",
        post: "博客",
        custom: "动态"
      }
    };
    return labels[lang][type];
  };

  // 根据类型获取标签颜色
  const getTypeColor = (type: NewsItem['type']) => {
    const colors = {
      project: "bg-[#5e6ad2]/10 dark:bg-[#7c8aff]/10 text-[#5e6ad2] dark:text-[#7c8aff]",
      award: "bg-[#f59e0b]/10 dark:bg-[#fbbf24]/10 text-[#f59e0b] dark:text-[#fbbf24]",
      publication: "bg-[#10b981]/10 dark:bg-[#34d399]/10 text-[#10b981] dark:text-[#34d399]",
      post: "bg-[#8e4ec6]/10 dark:bg-[#a78bfa]/10 text-[#8e4ec6] dark:text-[#a78bfa]",
      custom: "bg-[#6e6e80]/10 dark:bg-[#9d9da6]/10 text-[#6e6e80] dark:text-[#9d9da6]"
    };
    return colors[type];
  };

  // 格式化日期显示
  const formatDate = (dateStr: string) => {
    const parts = dateStr.split('-');
    if (parts.length === 2) {
      return lang === 'zh' ? `${parts[0]}.${parts[1]}` : `${parts[0]}.${parts[1]}`;
    } else if (parts.length === 3) {
      return lang === 'zh' 
        ? `${parts[0]}.${parts[1]}.${parts[2]}`
        : `${parts[0]}.${parts[1]}.${parts[2]}`;
    }
    return dateStr;
  };

  // 按日期排序（最新的在前）
  const sortedNews = [...news].sort((a, b) => b.date.localeCompare(a.date));

  if (sortedNews.length === 0) return null;

  return (
    <section id="news" className="w-full py-4 scroll-mt-20">
      <h2 className="text-2xl font-semibold mb-6 text-[#16161d] dark:text-[#e6e6e8] flex items-center gap-2">
        <span>📰</span>
        <span>{t('title')}</span>
      </h2>

      <div className="space-y-1">
        {sortedNews.map((item) => {
          const refTitle = getRefTitle(item);
          const title = item.title ? getLocalizedString(item.title, lang) : refTitle;
          const link = item.link || (item.refId ? `#${item.type}s` : null);

          const content = (
            <div className="group flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-[#f6f6f7] dark:hover:bg-[#1a1a1f] transition-colors">
              {/* 日期 */}
              <span className="text-xs font-medium text-[#9d9da6] dark:text-[#6e6e80] w-14 flex-shrink-0">
                {formatDate(item.date)}
              </span>

              {/* 图标 */}
              <span className="text-base flex-shrink-0">
                {getIcon(item)}
              </span>

              {/* 标题 */}
              <span className="text-sm text-[#16161d] dark:text-[#e6e6e8] group-hover:text-[#5e6ad2] dark:group-hover:text-[#7c8aff] transition-colors flex-1 truncate">
                {title}
              </span>

              {/* 类型标签 */}
              <span className={`text-xs font-medium px-2 py-0.5 rounded ${getTypeColor(item.type)} flex-shrink-0`}>
                {getTypeLabel(item.type)}
              </span>

              {/* 链接图标 */}
              {link && (
                <svg className="w-3.5 h-3.5 text-[#9d9da6] dark:text-[#6e6e80] group-hover:text-[#5e6ad2] dark:group-hover:text-[#7c8aff] transition-colors flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              )}
            </div>
          );

          if (link) {
            if (link.startsWith('http')) {
              return (
                <a
                  key={item.id}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {content}
                </a>
              );
            } else {
              return (
                <Link key={item.id} href={link}>
                  {content}
                </Link>
              );
            }
          }

          return <div key={item.id}>{content}</div>;
        })}
      </div>
    </section>
  );
}
