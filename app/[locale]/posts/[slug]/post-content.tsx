"use client";

import { Post } from "@/interfaces/post";
import { useEffect, useState } from "react";
import Image from "next/image";
import Utterances from "@/components/utterances";
import { siteConfig } from "@/config";

type TOCItem = {
  id: string;
  text: string;
  level: number;
};

export default function PostContent({ post }: { post: Post }) {
  const [toc, setToc] = useState<TOCItem[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const [isTocExpanded, setIsTocExpanded] = useState(true);

  // 从 HTML 内容中提取标题生成目录
  useEffect(() => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(post.content, "text/html");
    const headings = doc.querySelectorAll("h2, h3");

    const items: TOCItem[] = [];
    headings.forEach((heading, index) => {
      const id = `heading-${index}`;
      const text = heading.textContent || "";
      const level = parseInt(heading.tagName[1]);
      items.push({ id, text, level });
    });

    setToc(items);
  }, [post.content]);

  // 监听滚动更新当前活跃标题
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-80px 0px -80% 0px" }
    );

    const headings = document.querySelectorAll(".post-content h2, .post-content h3");
    headings.forEach((heading, index) => {
      heading.id = `heading-${index}`;
      observer.observe(heading);
    });

    return () => observer.disconnect();
  }, [post.content]);

  const scrollToHeading = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const top = element.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12">
      {/* 主内容区 */}
      <div className="lg:col-span-3">
        {/* 文章头部 */}
        <header className="mb-8">
          {/* 分类标签 */}
          {post.category && (
            <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-[#5e6ad2]/10 dark:bg-[#7c8aff]/10 text-[#5e6ad2] dark:text-[#7c8aff] mb-4">
              {post.category}
            </span>
          )}

          {/* 标题 */}
          <h1 className="text-3xl lg:text-4xl font-bold text-[#16161d] dark:text-[#e6e6e8] mb-4 leading-tight">
            {post.title}
          </h1>

          {/* 元信息 */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-[#6e6e80] dark:text-[#9d9da6]">
            {/* 作者 */}
            <div className="flex items-center gap-2">
              {post.author.picture && (
                <img
                  src={post.author.picture}
                  alt={post.author.name}
                  className="w-6 h-6 rounded-full"
                />
              )}
              <span>{post.author.name}</span>
            </div>

            <span className="text-[#e6e6e8] dark:text-[#2a2a2e]">·</span>

            {/* 日期 */}
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString("zh-CN", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            </div>

            <span className="text-[#e6e6e8] dark:text-[#2a2a2e]">·</span>

            {/* 阅读时间 */}
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{post.readingTime?.text || "5 min read"}</span>
            </div>
          </div>
        </header>

        {/* 封面图 */}
        {(() => {
          // 根据 slug 计算 hash，用于选择默认封面图
          const slugHash = post.slug.split("").reduce((acc, char) => {
            return char.charCodeAt(0) + ((acc << 5) - acc);
          }, 0);
          const getDefaultCover = () => {
            const defaults = siteConfig.posts.defaultCoverImages;
            if (!defaults || defaults.length === 0) return undefined;
            return defaults[Math.abs(slugHash) % defaults.length];
          };
          const displayCoverImage = post.coverImage || getDefaultCover();

          return displayCoverImage ? (
            <div className="relative w-full h-64 lg:h-80 rounded-xl overflow-hidden mb-8 bg-[#f6f6f7] dark:bg-[#1a1a1f]">
              <Image
                src={displayCoverImage}
                alt={post.title}
                fill
                className="object-cover"
              />
            </div>
          ) : null;
        })()}

        {/* 过时提醒 */}
        {(() => {
          const outdatedConfig = siteConfig.posts.outdatedNotice;
          if (!outdatedConfig?.enabled) return null;

          // 检查文章级别的过时设置
          const outdatedMode = post.outdated || 'auto';
          if (outdatedMode === 'never') return null;

          const postDate = new Date(post.date);
          const now = new Date();
          const diffTime = Math.abs(now.getTime() - postDate.getTime());
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

          // 'always' 立刻显示，'auto' 按阈值计算
          if (outdatedMode === 'auto' && diffDays < outdatedConfig.thresholdDays) return null;

          const message = outdatedConfig.message.replace('{days}', String(diffDays));

          return (
            <div className="mb-8 p-4 rounded-lg border border-amber-200 dark:border-amber-800/50 bg-amber-50 dark:bg-amber-900/20">
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <p className="text-sm text-amber-800 dark:text-amber-200">
                  {message}
                </p>
              </div>
            </div>
          );
        })()}

        {/* 文章内容 */}
        <article
          className="post-content"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* 文章底部 */}
        <footer className="mt-12 pt-8 border-t border-[#e6e6e8] dark:border-[#2a2a2e]">
          <div className="flex items-center justify-between">
            <div className="text-sm text-[#6e6e80] dark:text-[#9d9da6]">
              感谢阅读！如有问题欢迎交流讨论。
            </div>
          </div>
        </footer>

        {/* Utterances 评论 */}
        {siteConfig.comments?.enabled && siteConfig.comments.provider === 'utterances' && (
          <Utterances
            repo={siteConfig.comments.utterances.repo}
            issueTerm={siteConfig.comments.utterances.issueTerm}
            label={siteConfig.comments.utterances.label}
          />
        )}
      </div>

      {/* 右侧目录 */}
      <aside className="hidden lg:block lg:col-span-1">
        <div className="sticky top-28">
          {toc.length > 0 && (
            <nav className="rounded-lg border border-[#e6e6e8] dark:border-[#2a2a2e] bg-white dark:bg-[#1a1a1f] overflow-hidden">
              <div
                className="p-4 flex items-center justify-between cursor-pointer hover:bg-gray-50 dark:hover:bg-[#202026] transition-colors"
                onClick={() => setIsTocExpanded(!isTocExpanded)}
              >
                <h3 className="text-sm font-semibold text-[#16161d] dark:text-[#e6e6e8] flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
                  </svg>
                  目录
                </h3>
                <svg
                  className={`w-4 h-4 text-[#6e6e80] dark:text-[#9d9da6] transition-transform duration-200 ${isTocExpanded ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>

              <div
                className={`transition-all duration-300 ease-in-out ${isTocExpanded ? 'max-h-[80vh] opacity-100' : 'max-h-0 opacity-0'
                  }`}
              >
                <ul className="px-4 pb-4 space-y-1 overflow-y-auto max-h-[75vh]">
                  {toc.map((item) => (
                    <li key={item.id}>
                      <button
                        onClick={() => scrollToHeading(item.id)}
                        className={`block w-full text-left text-sm py-1.5 transition-colors ${item.level === 3 ? "pl-4" : ""
                          } ${activeId === item.id
                            ? "text-[#5e6ad2] dark:text-[#7c8aff] font-medium"
                            : "text-[#6e6e80] dark:text-[#9d9da6] hover:text-[#16161d] dark:hover:text-[#e6e6e8]"
                          }`}
                      >
                        {item.text}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>
          )}

          {/* 快速操作 */}
          <div className="mt-4 p-4 rounded-lg border border-[#e6e6e8] dark:border-[#2a2a2e] bg-white dark:bg-[#1a1a1f]">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-2 text-sm text-[#6e6e80] dark:text-[#9d9da6] hover:text-[#5e6ad2] dark:hover:text-[#7c8aff] transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
              回到顶部
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
