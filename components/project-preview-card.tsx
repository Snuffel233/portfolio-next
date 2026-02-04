"use client";

import { Project } from "@/interfaces/project";
import { getLocalizedString } from "@/lib/i18n-utils";
import Link from "next/link";

type ProjectPreviewCardProps = {
  project: Project;
  locale: string;
};

export default function ProjectPreviewCard({ project, locale }: ProjectPreviewCardProps) {
  const lang = locale as 'en' | 'zh';

  return (
    <Link
      href={`/${locale}/projects#${project.id}`}
      className="group block h-full"
    >
      <div className="bg-white dark:bg-[#1a1a1f] border border-[#e6e6e8] dark:border-[#2a2a2e] rounded-xl hover:border-[#5e6ad2] dark:hover:border-[#7c8aff] hover:shadow-lg transition-all duration-300 h-full flex flex-col md:flex-row">
        {/* 项目图片 */}
        {project.image && (
          <div className="relative w-full md:w-56 h-44 md:h-full bg-[#f6f6f7] dark:bg-[#0a0a0b] flex-shrink-0 overflow-hidden rounded-t-xl md:rounded-l-xl md:rounded-tr-none">
            <img 
              src={project.image} 
              alt={getLocalizedString(project.name, lang)}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 rounded-t-xl md:rounded-l-xl md:rounded-tr-none"
            />
          </div>
        )}

        {/* 内容区域 */}
        <div className="p-5 flex-1 flex flex-col">
          {/* 标题 */}
          <h3 className="font-semibold text-lg text-[#16161d] dark:text-[#e6e6e8] group-hover:text-[#5e6ad2] dark:group-hover:text-[#7c8aff] transition-colors mb-2 line-clamp-2">
            {getLocalizedString(project.name, lang)}
          </h3>

          {/* 描述 */}
          <p className="text-sm text-[#6e6e80] dark:text-[#9d9da6] line-clamp-2 mb-4 flex-1">
            {getLocalizedString(project.description, lang)}
          </p>

          {/* 技术栈标签 */}
          {project.techStack && project.techStack.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-3">
              {project.techStack.slice(0, 4).map((tech, index) => (
                <span 
                  key={index}
                  className="px-2 py-0.5 bg-[#5e6ad2]/10 dark:bg-[#7c8aff]/10 text-[#5e6ad2] dark:text-[#7c8aff] text-xs rounded"
                >
                  {tech}
                </span>
              ))}
              {project.techStack.length > 4 && (
                <span className="px-2 py-0.5 text-[#6e6e80] dark:text-[#9d9da6] text-xs">
                  +{project.techStack.length - 4}
                </span>
              )}
            </div>
          )}

          {/* 标签和链接 */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#f6f6f7] dark:bg-[#0a0a0b] text-[#6e6e80] dark:text-[#9d9da6] text-xs rounded-md">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              {getLocalizedString(project.role, lang)}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#f6f6f7] dark:bg-[#0a0a0b] text-[#9d9da6] dark:text-[#6e6e80] text-xs rounded-md">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {project.period}
            </span>
            
            {/* 项目链接图标 */}
            {project.links && (
              <div className="flex items-center gap-1 ml-auto">
                {project.links.github && (
                  <div className="w-6 h-6 flex items-center justify-center text-[#6e6e80] dark:text-[#9d9da6] group-hover:text-[#5e6ad2] dark:group-hover:text-[#7c8aff] transition-colors">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  </div>
                )}
                {project.links.demo && (
                  <div className="w-6 h-6 flex items-center justify-center text-[#6e6e80] dark:text-[#9d9da6] group-hover:text-[#5e6ad2] dark:group-hover:text-[#7c8aff] transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
