'use client';

import { motion } from "motion/react";
import { useState, useMemo } from "react";
import { Post } from "@/interfaces/post";
import PostPreview from "@/components/post-preview";
import TextType from "@/components/text/TextType";
import { SiGithub, SiOrcid, SiLinkedin, SiGooglescholar, SiResearchgate } from "react-icons/si";
import { LuPaperclip, LuMail } from "react-icons/lu";
import { FaXTwitter } from "react-icons/fa6";
import ProjectsPreviewSection from "@/components/projects-preview-section";
import PublicationsSection from "@/components/publications-section";
import EducationSection from "@/components/education-section";
import AwardsSection from "@/components/awards-section";
import NewsSection from "@/components/news-section";
import Avatar from "@/components/avatar";
import GitHubHeatmap from "@/components/github-heatmap";
import BannerCarousel from "@/components/banner-carousel";
import TagCloud from "@/components/tag-cloud";
import CategoryFilter from "@/components/category-filter";
import { siteConfig } from "@/config";

interface HomeClientProps {
  locale: string;
  allPosts: Post[];
  allTags: { tag: string; count: number }[];
  allCategories: string[];
  translations: {
    greeting: string;
    bioTitle: string;
    postsTitle: string;
    resume: string;
  };
}

export default function HomeClient({ locale, allPosts, allTags, allCategories, translations }: HomeClientProps) {
  const { sections } = siteConfig;

  // 筛选状态
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  // 获取 Banner 配置（从sections数组中获取）
  const bannerSection = sections.find((s) => s.id === 'banner');

  // 获取精选文章（用于 Banner）
  const featuredPosts = useMemo(() => {
    if (!bannerSection?.show || !('featuredPostSlugs' in bannerSection)) return [];
    const slugs = (bannerSection as { featuredPostSlugs?: string[] }).featuredPostSlugs || [];
    return slugs
      .map((slug: string) => allPosts.find((post) => post.slug === slug))
      .filter((post): post is Post => post !== undefined);
  }, [allPosts, bannerSection]);

  // 过滤后的文章
  const filteredPosts = useMemo(() => {
    return allPosts.filter((post) => {
      // 分类筛选
      if (selectedCategories.length > 0 && post.category) {
        if (!selectedCategories.includes(post.category)) return false;
      } else if (selectedCategories.length > 0 && !post.category) {
        return false;
      }

      // 标签筛选
      if (selectedTags.length > 0) {
        if (!post.tags || !selectedTags.some((tag) => post.tags?.includes(tag))) {
          return false;
        }
      }

      return true;
    });
  }, [allPosts, selectedCategories, selectedTags]);

  // 标签切换
  const handleTagSelect = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  // 分类切换
  const handleCategorySelect = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-white via-[#fafafa] to-white dark:from-[#0a0a0b] dark:via-[#16161d] dark:to-[#0a0a0b] transition-colors duration-300">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-16 pt-20 lg:pt-32 relative">
        <motion.div
          className="lg:col-span-1"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0 }}
        >
          <div className="lg:sticky lg:top-32 py-8">
            <div className="relative z-40 flex flex-col items-start gap-8 px-4">
              {/* 头像区域 - 大屏居中，小屏靠左 */}
              <motion.div
                className="w-full flex justify-start"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Avatar />
              </motion.div>

              {/* 文字和按钮区域 */}
              <motion.div
                className="flex flex-col gap-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight leading-tight text-[#16161d] dark:text-[#e6e6e8] transition-colors duration-300">
                  {translations.greeting}{" "}
                  <TextType
                    text={siteConfig.alternativeNames}
                    typingSpeed={150}
                    pauseDuration={5000}
                    showCursor={true}
                    textColors={["#5e6ad2"]}
                  />
                  <span className="inline-block ml-2">👋</span>
                </h1>

                {/* 信息栏 */}
                <motion.div
                  className="flex flex-col gap-3 text-sm text-[#6e6e80] dark:text-[#9d9da6] transition-colors duration-300"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <div className="flex items-center gap-2.5">
                    <svg className="w-4 h-4 text-[#9d9da6] dark:text-[#6e6e80]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span>{siteConfig.contact.email}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <svg className="w-4 h-4 text-[#9d9da6] dark:text-[#6e6e80]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    <span>{siteConfig.contact.university[locale as 'en' | 'zh']}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <svg className="w-4 h-4 text-[#9d9da6] dark:text-[#6e6e80]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>{siteConfig.contact.location[locale as 'en' | 'zh']}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <svg className="w-4 h-4 text-[#9d9da6] dark:text-[#6e6e80]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="font-medium text-[#5e6ad2] dark:text-[#7c8aff]">{siteConfig.contact.personality}</span>
                  </div>
                </motion.div>

                <motion.div
                  className="flex flex-col gap-2.5"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                >
                  {/* 社交链接列表 */}
                  <div className="flex flex-wrap gap-2">
                    {siteConfig.social.github.show && (
                      <a
                        href={siteConfig.social.github.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 flex items-center justify-center bg-white dark:bg-[#1a1a1f] text-[#6e6e80] dark:text-[#9d9da6] hover:text-[#5e6ad2] dark:hover:text-[#7c8aff] transition-all duration-200 rounded-full border border-[#e6e6e8] dark:border-[#2a2a2e] hover:border-[#5e6ad2] dark:hover:border-[#7c8aff] hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
                        title="GitHub"
                      >
                        <SiGithub className="w-5 h-5" />
                      </a>
                    )}
                    {siteConfig.social.orcid.show && (
                      <a
                        href={siteConfig.social.orcid.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 flex items-center justify-center bg-white dark:bg-[#1a1a1f] text-[#6e6e80] dark:text-[#9d9da6] hover:text-[#5e6ad2] dark:hover:text-[#7c8aff] transition-all duration-200 rounded-full border border-[#e6e6e8] dark:border-[#2a2a2e] hover:border-[#5e6ad2] dark:hover:border-[#7c8aff] hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
                        title="ORCID"
                      >
                        <SiOrcid className="w-5 h-5" />
                      </a>
                    )}
                    {siteConfig.social.linkedin?.show && (
                      <a
                        href={siteConfig.social.linkedin.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 flex items-center justify-center bg-white dark:bg-[#1a1a1f] text-[#6e6e80] dark:text-[#9d9da6] hover:text-[#5e6ad2] dark:hover:text-[#7c8aff] transition-all duration-200 rounded-full border border-[#e6e6e8] dark:border-[#2a2a2e] hover:border-[#5e6ad2] dark:hover:border-[#7c8aff] hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
                        title="LinkedIn"
                      >
                        <SiLinkedin className="w-5 h-5" />
                      </a>
                    )}
                    {siteConfig.social.twitter?.show && (
                      <a
                        href={siteConfig.social.twitter.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 flex items-center justify-center bg-white dark:bg-[#1a1a1f] text-[#6e6e80] dark:text-[#9d9da6] hover:text-[#5e6ad2] dark:hover:text-[#7c8aff] transition-all duration-200 rounded-full border border-[#e6e6e8] dark:border-[#2a2a2e] hover:border-[#5e6ad2] dark:hover:border-[#7c8aff] hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
                        title="X (Twitter)"
                      >
                        <FaXTwitter className="w-5 h-5" />
                      </a>
                    )}
                    {siteConfig.social.scholar?.show && (
                      <a
                        href={siteConfig.social.scholar.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 flex items-center justify-center bg-white dark:bg-[#1a1a1f] text-[#6e6e80] dark:text-[#9d9da6] hover:text-[#5e6ad2] dark:hover:text-[#7c8aff] transition-all duration-200 rounded-full border border-[#e6e6e8] dark:border-[#2a2a2e] hover:border-[#5e6ad2] dark:hover:border-[#7c8aff] hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
                        title="Google Scholar"
                      >
                        <SiGooglescholar className="w-5 h-5" />
                      </a>
                    )}
                    {siteConfig.social.researchgate?.show && (
                      <a
                        href={siteConfig.social.researchgate.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 flex items-center justify-center bg-white dark:bg-[#1a1a1f] text-[#6e6e80] dark:text-[#9d9da6] hover:text-[#5e6ad2] dark:hover:text-[#7c8aff] transition-all duration-200 rounded-full border border-[#e6e6e8] dark:border-[#2a2a2e] hover:border-[#5e6ad2] dark:hover:border-[#7c8aff] hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
                        title="ResearchGate"
                      >
                        <SiResearchgate className="w-5 h-5" />
                      </a>
                    )}
                    {siteConfig.social.email?.show && (
                      <a
                        href={siteConfig.social.email.url}
                        className="w-10 h-10 flex items-center justify-center bg-white dark:bg-[#1a1a1f] text-[#6e6e80] dark:text-[#9d9da6] hover:text-[#5e6ad2] dark:hover:text-[#7c8aff] transition-all duration-200 rounded-full border border-[#e6e6e8] dark:border-[#2a2a2e] hover:border-[#5e6ad2] dark:hover:border-[#7c8aff] hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
                        title="Email"
                      >
                        <LuMail className="w-5 h-5" />
                      </a>
                    )}
                  </div>

                  {/* 简历按钮 - 通栏 */}
                  {siteConfig.social.resume.show && (
                    <a
                      href={siteConfig.social.resume.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-4 py-3 bg-white dark:bg-[#1a1a1f] text-[#16161d] dark:text-[#e6e6e8] hover:text-[#5e6ad2] dark:hover:text-[#7c8aff] transition-all duration-200 text-sm font-medium rounded-lg border border-[#e6e6e8] dark:border-[#2a2a2e] hover:border-[#5e6ad2] dark:hover:border-[#7c8aff] shadow-[0_1px_2px_rgba(0,0,0,0.04)] dark:shadow-[0_1px_2px_rgba(0,0,0,0.3)] hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
                    >
                      <LuPaperclip className="w-5 h-5" />
                      {translations.resume}
                    </a>
                  )}
                </motion.div>

                {/* GitHub 热力图 */}
                {siteConfig.social.github.showHeatmap && siteConfig.social.github.username && (
                  <motion.div
                    className="mt-8 pt-8 border-t border-[#e6e6e8] dark:border-[#2a2a2e]"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                  >
                    <GitHubHeatmap username={siteConfig.social.github.username} />
                  </motion.div>
                )}
              </motion.div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="lg:col-span-2 py-8 px-4"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* 动态渲染排序后的板块 */}
          {sections
            .filter((section) => section.show)
            .map((section, index) => {
              switch (section.id) {
                case 'bio':
                  return (
                    <motion.div
                      key="bio"
                      id="bio"
                      className="mb-16 scroll-mt-20"
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <h2 className="text-2xl font-semibold mb-6 text-[#16161d] dark:text-[#e6e6e8] flex items-center gap-2 transition-colors duration-300">
                        <span>👋</span>
                        <span>{translations.bioTitle}</span>
                      </h2>
                      <div className="space-y-4">
                        <p className="text-base text-[#3d3d4e] dark:text-[#b4b4be] leading-[1.8] transition-colors duration-300" lang={locale}>
                          {siteConfig.bio[locale as 'en' | 'zh']}
                        </p>
                      </div>
                    </motion.div>
                  );

                case 'news':
                  return siteConfig.news.enabled ? (
                    <motion.div
                      key="news"
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <NewsSection
                        news={siteConfig.news.data.slice(0, siteConfig.news.maxItems)}
                        projects={siteConfig.projects.data}
                        awards={siteConfig.awards.data}
                        publications={siteConfig.publications.data}
                        posts={allPosts}
                        locale={locale}
                      />
                    </motion.div>
                  ) : null;

                case 'education':
                  return siteConfig.education.enabled ? (
                    <motion.div
                      key="education"
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <EducationSection
                        education={siteConfig.education.data}
                        locale={locale}
                      />
                    </motion.div>
                  ) : null;

                case 'awards':
                  return siteConfig.awards.enabled ? (
                    <motion.div
                      key="awards"
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <AwardsSection
                        awards={siteConfig.awards.data}
                        locale={locale}
                      />
                    </motion.div>
                  ) : null;

                case 'projects':
                  return siteConfig.projects.enabled ? (
                    <motion.div
                      key="projects"
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <ProjectsPreviewSection
                        projects={siteConfig.projects.data}
                        locale={locale}
                      />
                    </motion.div>
                  ) : null;

                case 'publications':
                  return siteConfig.publications.enabled ? (
                    <motion.div
                      key="publications"
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <PublicationsSection
                        publications={siteConfig.publications.data}
                      />
                    </motion.div>
                  ) : null;

                case 'banner':
                  return featuredPosts.length > 0 ? (
                    <motion.div
                      key="banner"
                      id="banner"
                      className="mb-8 scroll-mt-20"
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <BannerCarousel
                        posts={featuredPosts}
                        locale={locale}
                        autoPlay={(bannerSection as { autoPlay?: boolean })?.autoPlay}
                        interval={(bannerSection as { interval?: number })?.interval}
                        style={(bannerSection as { style?: 'default' | 'overlay' | 'minimal' | 'cards' })?.style}
                      />
                    </motion.div>
                  ) : null;

                case 'posts':
                  return siteConfig.posts.enabled ? (
                    <motion.div
                      key="posts"
                      id="posts"
                      className="mt-8 scroll-mt-20"
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <h2 className="text-2xl font-semibold mb-6 text-[#16161d] dark:text-[#e6e6e8] flex items-center gap-2 transition-colors duration-300">
                        <span>✍️</span>
                        <span>{translations.postsTitle}</span>
                      </h2>

                      {/* 分类快速选择 */}
                      {allCategories.length > 0 && (
                        <CategoryFilter
                          categories={allCategories}
                          selectedCategories={selectedCategories}
                          onCategorySelect={handleCategorySelect}
                          onClearAll={() => setSelectedCategories([])}
                        />
                      )}

                      {/* 标签云 */}
                      {allTags.length > 0 && (
                        <TagCloud
                          tags={allTags}
                          selectedTags={selectedTags}
                          onTagSelect={handleTagSelect}
                          onClearAll={() => setSelectedTags([])}
                        />
                      )}

                      {/* 筛选结果提示 */}
                      {(selectedCategories.length > 0 || selectedTags.length > 0) && (
                        <p className="text-sm text-[#6e6e80] dark:text-[#9d9da6] mb-4">
                          找到 {filteredPosts.length} 篇文章
                          {filteredPosts.length !== allPosts.length && (
                            <button
                              onClick={() => {
                                setSelectedCategories([]);
                                setSelectedTags([]);
                              }}
                              className="ml-2 text-[#5e6ad2] dark:text-[#7c8aff] hover:underline"
                            >
                              清除所有筛选
                            </button>
                          )}
                        </p>
                      )}

                      {filteredPosts.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {filteredPosts.map((post, postIndex) => (
                            <motion.div
                              key={post.slug}
                              initial={{ opacity: 0, y: 20 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true }}
                              transition={{
                                duration: 0.5,
                                delay: postIndex * 0.1
                              }}
                            >
                              <PostPreview
                                title={post.title}
                                coverImage={post.coverImage}
                                date={post.date}
                                author={post.author}
                                slug={post.slug}
                                excerpt={post.excerpt}
                                content={post.content}
                                ogImage={post.ogImage}
                                readingTime={post.readingTime}
                                category={post.category}
                              />
                            </motion.div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-12 text-[#6e6e80] dark:text-[#9d9da6]">
                          <p>没有找到匹配的文章</p>
                        </div>
                      )}
                    </motion.div>
                  ) : null;

                default:
                  return null;
              }
            })}
        </motion.div>
      </div>
    </div>
  );
}
