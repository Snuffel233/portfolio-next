import { getTranslations } from 'next-intl/server';
import { siteConfig } from "@/config";
import ProjectsSection from "@/components/projects-section";
import Link from "next/link";

export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations('projects');

  return (
    <div className="w-full bg-gradient-to-b from-white via-[#fafafa] to-white dark:from-[#0a0a0b] dark:via-[#16161d] dark:to-[#0a0a0b] min-h-screen">
      <div className="max-w-5xl mx-auto px-4 py-20 lg:py-32">
        {/* 返回按钮 */}
        <Link 
          href="/"
          className="inline-flex items-center gap-2 text-sm text-[#6e6e80] dark:text-[#9d9da6] hover:text-[#5e6ad2] dark:hover:text-[#7c8aff] transition-colors mb-8"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          {t('backToHome')}
        </Link>

        {/* 页面标题 */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-[#16161d] dark:text-[#e6e6e8] mb-4 flex items-center gap-3">
            <span>💼</span>
            <span>{t('title')}</span>
          </h1>
          <p className="text-lg text-[#6e6e80] dark:text-[#9d9da6]">
            {t('description')}
          </p>
        </div>

        {/* 项目列表 */}
        <ProjectsSection projects={siteConfig.projects.data} locale={locale} />
      </div>
    </div>
  );
}
