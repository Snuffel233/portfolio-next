import { Education } from "@/interfaces/education";
import { useTranslations } from 'next-intl';
import { getLocalizedString } from "@/lib/i18n-utils";

type EducationSectionProps = {
  education: Education[];
  locale: string;
};

export default function EducationSection({ education, locale }: EducationSectionProps) {
  const t = useTranslations('home.education');
  const lang = locale as 'en' | 'zh';

  return (
    <section id="education" className="w-full py-4 scroll-mt-20">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-[#16161d] dark:text-[#e6e6e8] flex items-center gap-2">
          <span>🎓</span>
          <span>{t('title')}</span>
        </h2>
      </div>

      <div className="space-y-3">
        {education.map((edu) => (
          <div
            key={edu.id}
            className="border border-[#e6e6e8] dark:border-[#2a2a2e] rounded-lg bg-white dark:bg-[#1a1a1f] hover:border-[#5e6ad2]/20 dark:hover:border-[#7c8aff]/20 transition-all duration-200"
          >
            <div className="p-4">
              <div className="flex gap-4">
                {/* 学校 Logo */}
                {edu.logo && (
                  <div className="flex-shrink-0 w-14 h-14 rounded-lg overflow-hidden bg-[#f6f6f7] dark:bg-[#0a0a0b] flex items-center justify-center p-2">
                    <img
                      src={edu.logo}
                      alt={`${getLocalizedString(edu.school, lang)} logo`}
                      className="w-full h-full object-contain"
                    />
                  </div>
                )}

                {/* 内容区域 */}
                <div className="flex-1 min-w-0">
                  {/* 学校名称和时间 */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1">
                    <h3 className="text-base font-medium text-[#5e6ad2] dark:text-[#7c8aff]">
                      {getLocalizedString(edu.school, lang)}
                    </h3>
                    <span className="px-2 py-0.5 text-xs rounded-full bg-[#5e6ad2]/10 dark:bg-[#7c8aff]/10 text-[#5e6ad2] dark:text-[#7c8aff] font-mono">
                      {edu.period}
                    </span>
                    {edu.isCurrent && (
                      <span className="px-2 py-0.5 text-xs rounded-full bg-[#10b981]/10 dark:bg-[#34d399]/10 text-[#10b981] dark:text-[#34d399]">
                        {t('current')}
                      </span>
                    )}
                  </div>

                  {/* 学位与专业 */}
                  <p className="text-sm text-[#10b981] dark:text-[#34d399] mb-2">
                    {getLocalizedString(edu.degree, lang)} · {getLocalizedString(edu.major, lang)}
                  </p>

                  {/* 描述 */}
                  {edu.description && (
                    <p className="text-sm text-[#6e6e80] dark:text-[#9d9da6] mb-2">
                      {getLocalizedString(edu.description, lang)}
                    </p>
                  )}

                  {/* 地点 */}
                  {edu.location && (
                    <div className="flex items-center gap-1.5 text-xs text-[#9d9da6] dark:text-[#6e6e80]">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {getLocalizedString(edu.location, lang)}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
