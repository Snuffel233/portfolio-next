"use client";

import { Project } from "@/interfaces/project";
import { useTranslations } from 'next-intl';
import { useState } from "react";
import { getLocalizedString, getLocalizedArray } from "@/lib/i18n-utils";

type ProjectsPreviewSectionProps = {
  projects: Project[];
  locale: string;
};

export default function ProjectsPreviewSection({ 
  projects, 
  locale,
}: ProjectsPreviewSectionProps) {
  const t = useTranslations('home.projects');
  const lang = locale as 'en' | 'zh';
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

  const toggleProject = (id: string) => {
    setExpandedProject(expandedProject === id ? null : id);
  };

  return (
    <section id="projects" className="w-full py-4 scroll-mt-20">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-[#16161d] dark:text-[#e6e6e8] flex items-center gap-2">
          <span>💼</span>
          <span>{t('title')}</span>
        </h2>
      </div>

      <div className="space-y-3">
        {projects.map((project) => {
          const isExpanded = expandedProject === project.id;
          
          return (
            <div
              key={project.id}
              className={`border rounded-lg transition-all duration-200 ${
                isExpanded
                  ? 'border-[#5e6ad2]/30 dark:border-[#7c8aff]/30 bg-white dark:bg-[#1a1a1f]'
                  : 'border-[#e6e6e8] dark:border-[#2a2a2e] bg-white dark:bg-[#1a1a1f] hover:border-[#5e6ad2]/20 dark:hover:border-[#7c8aff]/20'
              }`}
            >
              <button
                onClick={() => toggleProject(project.id)}
                className="w-full text-left flex"
              >
                <div className="flex flex-col sm:flex-row w-full">
                  {/* 项目图片 */}
                  {project.image && (
                    <div className="relative flex-shrink-0 w-full sm:w-44 h-36 sm:h-auto sm:self-stretch overflow-hidden sm:rounded-l-lg">
                      <img 
                        src={project.image} 
                        alt={getLocalizedString(project.name, lang)}
                        className="w-full h-full object-cover"
                      />
                      {/* 右侧渐变遮罩 */}
                      <div className="hidden sm:block absolute inset-y-0 right-0 w-12 bg-gradient-to-r from-transparent to-white dark:to-[#1a1a1f]"></div>
                      {/* 底部渐变遮罩（移动端） */}
                      <div className="sm:hidden absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-white dark:from-[#1a1a1f] to-transparent"></div>
                    </div>
                  )}
                  
                  <div className="flex-1 min-w-0 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        {/* 标题和时间 */}
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-2">
                          <h3 className="text-base font-semibold text-[#16161d] dark:text-[#e6e6e8]">
                            {getLocalizedString(project.name, lang)}
                          </h3>
                          <span className="px-2 py-0.5 text-xs rounded-full bg-[#5e6ad2]/10 dark:bg-[#7c8aff]/10 text-[#5e6ad2] dark:text-[#7c8aff] font-mono">
                            {project.period}
                          </span>
                        </div>
                        
                        {/* 角色 */}
                        <p className="text-sm text-[#10b981] dark:text-[#34d399] mb-2">
                          {getLocalizedString(project.role, lang)}
                        </p>
                        
                        {/* 描述 */}
                        <p className="text-sm text-[#6e6e80] dark:text-[#9d9da6] line-clamp-2 mb-3">
                          {getLocalizedString(project.description, lang)}
                        </p>

                        {/* 技术栈 */}
                        {project.techStack && project.techStack.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {project.techStack.map((tech) => (
                              <span 
                                key={tech} 
                                className="px-2 py-0.5 text-xs rounded bg-[#f59e0b]/10 dark:bg-[#fbbf24]/10 text-[#d97706] dark:text-[#fbbf24]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                      
                      <svg 
                        className={`w-4 h-4 text-[#9d9da6] flex-shrink-0 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </button>

              {isExpanded && (
                <div className="px-4 pb-4 border-t border-[#e6e6e8] dark:border-[#2a2a2e]">
                  <div className="pt-3 space-y-3">
                    {project.responsibilities && (
                      <div>
                        <h4 className="text-sm font-medium text-[#16161d] dark:text-[#e6e6e8] mb-1">
                          {t('responsibilities')}
                        </h4>
                        <p className="text-sm text-[#6e6e80] dark:text-[#9d9da6] leading-relaxed">
                          {getLocalizedArray(project.responsibilities, lang).join(' ')}
                        </p>
                      </div>
                    )}

                    {project.achievements && getLocalizedArray(project.achievements, lang).length > 0 && (
                      <div>
                        <h4 className="text-sm font-medium text-[#16161d] dark:text-[#e6e6e8] mb-1">
                          {t('achievements')}
                        </h4>
                        <p className="text-sm text-[#6e6e80] dark:text-[#9d9da6] leading-relaxed">
                          {getLocalizedArray(project.achievements, lang).join(' ')}
                        </p>
                      </div>
                    )}

                    {(project.links?.github || project.links?.demo) && (
                      <div className="flex items-center gap-4 pt-1">
                        {project.links?.github && (
                          <a 
                            href={project.links.github} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="flex items-center gap-1.5 text-sm text-[#6e6e80] dark:text-[#9d9da6] hover:text-[#5e6ad2] dark:hover:text-[#7c8aff] transition-colors"
                          >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                            GitHub
                          </a>
                        )}
                        {project.links?.demo && (
                          <a 
                            href={project.links.demo} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="flex items-center gap-1.5 text-sm text-[#5e6ad2] dark:text-[#7c8aff] hover:underline"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
                            Demo
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
