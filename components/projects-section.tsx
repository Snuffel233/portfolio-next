"use client";

import { Project } from "@/interfaces/project";
import { useEffect, useState } from "react";
import markdownToHtml from "@/lib/markdownToHtml";
import { useTranslations } from 'next-intl';
import { getLocalizedString, getLocalizedArray } from "@/lib/i18n-utils";

type ProjectsSectionProps = {
  projects: Project[];
  locale: string;
};

export default function ProjectsSection({ projects, locale }: ProjectsSectionProps) {
  const [projectContent, setProjectContent] = useState<Record<string, string>>({});
  const [expandedProject, setExpandedProject] = useState<string | null>(null);
  const t = useTranslations('home.projects');
  const lang = locale as 'en' | 'zh';

  useEffect(() => {
    projects.forEach(async (p) => {
      if (p.content) {
        const html = await markdownToHtml(p.content);
        setProjectContent((prev) => ({ ...prev, [p.id]: html }));
      }
    });
  }, [projects]);

  const toggleProject = (id: string) => {
    setExpandedProject(expandedProject === id ? null : id);
  };

  return (
    <section id="projects" className="w-full py-12 scroll-mt-20">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
          <span>🚀</span>
          <span>{t('title')}</span>
        </h2>
      </div>

      <div className="space-y-4">
        {projects.map((project) => {
          const isExpanded = expandedProject === project.id;
          
          return (
            <div
              key={project.id}
              className={`border rounded-lg transition-all duration-200 ${
                isExpanded
                  ? 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 shadow-sm'
                  : 'border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-gray-300 dark:hover:border-gray-700'
              }`}
            >
              <button
                onClick={() => toggleProject(project.id)}
                className="w-full text-left p-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
                      <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                        {getLocalizedString(project.name, lang)}
                      </h3>
                      <span className="text-sm text-gray-500 dark:text-gray-400 font-mono">
                        {project.period}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                      {getLocalizedString(project.role, lang)}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">
                      {getLocalizedString(project.description, lang)}
                    </p>
                  </div>
                  <svg 
                    className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
                {project.techStack && project.techStack.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="px-2 py-0.5 text-xs rounded bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </button>
              {isExpanded && (
                <div className="px-4 pb-4 border-t border-gray-100 dark:border-gray-800">
                  <div className="pt-4 space-y-4">
                    {project.responsibilities && (
                      <div>
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-1.5">{t('responsibilities')}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                          {getLocalizedArray(project.responsibilities, lang).join(' ')}
                        </p>
                      </div>
                    )}
                    {project.achievements && getLocalizedArray(project.achievements, lang).length > 0 && (
                      <div>
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-1.5">{t('achievements')}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                          {getLocalizedArray(project.achievements, lang).join(' ')}
                        </p>
                      </div>
                    )}
                    {(project.links?.github || project.links?.demo) && (
                      <div className="flex items-center gap-4 pt-2">
                        {project.links?.github && (
                          <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                            GitHub
                          </a>
                        )}
                        {project.links?.demo && (
                          <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm text-blue-600 dark:text-blue-400 hover:underline">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
                            Demo
                          </a>
                        )}
                      </div>
                    )}
                    {projectContent[project.id] && (
                      <div className="pt-2">
                        <div className="prose prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: projectContent[project.id] }} />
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
