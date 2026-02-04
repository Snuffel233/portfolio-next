'use client';

import { Award } from "@/interfaces/award";
import { useTranslations } from 'next-intl';
import { getLocalizedString } from "@/lib/i18n-utils";

type AwardsSectionProps = {
  awards: Award[];
  locale: string;
};

export default function AwardsSection({ awards, locale }: AwardsSectionProps) {
  const t = useTranslations('home.awards');
  const lang = locale as 'en' | 'zh';

  // 根据级别返回不同颜色
  const getLevelStyle = (level: string | { zh: string; en: string } | undefined) => {
    if (!level) return 'bg-[#f6f6f7] dark:bg-[#0a0a0b] text-[#6e6e80] dark:text-[#9d9da6]';
    
    const levelStr = typeof level === 'string' ? level : level[lang];
    
    if (levelStr.includes('国家') || levelStr.toLowerCase().includes('national')) {
      return 'bg-[#f59e0b]/10 dark:bg-[#fbbf24]/10 text-[#d97706] dark:text-[#fbbf24]';
    }
    if (levelStr.includes('省') || levelStr.includes('市') || levelStr.toLowerCase().includes('provincial')) {
      return 'bg-[#5e6ad2]/10 dark:bg-[#7c8aff]/10 text-[#5e6ad2] dark:text-[#7c8aff]';
    }
    return 'bg-[#10b981]/10 dark:bg-[#34d399]/10 text-[#10b981] dark:text-[#34d399]';
  };

  return (
    <section id="awards" className="w-full py-4 scroll-mt-20">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-[#16161d] dark:text-[#e6e6e8] flex items-center gap-2 line-clamp-1">
          <span>🏆</span>
          <span className="line-clamp-1">{t('title')}</span>
        </h2>
      </div>

      <div className="space-y-2">
        {awards.map((award) => (
          <div
            key={award.id}
            className="group flex items-baseline gap-4 py-2 px-3 -mx-3 rounded-lg hover:bg-[#f6f6f7] dark:hover:bg-[#1a1a1f] transition-colors duration-200"
          >
            <div className="flex-shrink-0 w-14">
              <span className="text-sm text-[#9d9da6] dark:text-[#6e6e80] font-mono">
                {award.date}
              </span>
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-sm text-[#16161d] dark:text-[#e6e6e8] leading-relaxed line-clamp-1">
                {award.level && (
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium mr-2 line-clamp-1 ${getLevelStyle(award.level)}`}>
                    {getLocalizedString(award.level, lang)}
                  </span>
                )}
                {getLocalizedString(award.description, lang)}
              </p>
              
              {/* 证书编号和查询链接 */}
              {(award.certificateNo || award.verifyUrl) && (
                <div className="flex items-center gap-3 mt-1.5">
                  {award.certificateNo && (
                    <span className="text-xs text-[#9d9da6] dark:text-[#6e6e80] font-mono line-clamp-1">
                      {lang === 'zh' ? '证书编号：' : 'Certificate No: '}{award.certificateNo}
                    </span>
                  )}
                  {award.verifyUrl && (
                    <a
                      href={award.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[#5e6ad2] dark:text-[#7c8aff] hover:underline line-clamp-1"
                    >
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                      {lang === 'zh' ? '查询验证' : 'Verify'}
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
