"use client";

import { memo } from 'react';
import { Mail, Heart } from 'lucide-react';
import { SiGithub, SiOrcid } from 'react-icons/si';
import { useTranslations } from 'next-intl';
import { siteConfig } from '@/config';

export const Footer = memo(() => {
  const t = useTranslations('footer');

  return (
    <footer className="w-full bg-white dark:bg-[#0a0a0b] py-12 mt-20 border-t border-gray-200 dark:border-[#2a2a2e]">
      <div className="max-w-7xl mx-auto px-4 ms:px-8">
        <div className="flex flex-col items-start justify-between gap-8">
          <pre className="font-mono text-sm bg-gray-50 dark:bg-[#1a1a1f] p-4 rounded-lg border border-gray-200 dark:border-[#2a2a2e] w-full max-w-md">
            <code className="text-gray-800 dark:text-[#e6e6e8]">
              <span className="text-purple-600 dark:text-[#a78bfa]">const</span>{" "}
              <span className="text-blue-600 dark:text-[#60a5fa]">author</span> = {"{"}
              {"\n"}
              {"  "}
              <span className="text-blue-600 dark:text-[#60a5fa]">name</span>:{" "}
              <span className="text-green-600 dark:text-[#34d399]">&apos;{siteConfig.name}&apos;</span>,
              {"\n"}
              {"  "}
              <span className="text-blue-600 dark:text-[#60a5fa]">lastUpdated</span>:{" "}
              <span className="text-green-600 dark:text-[#34d399]">&apos;{new Date().getFullYear()}&apos;</span>
              {"\n"}
              {"}"};
            </code>
          </pre>

          <div className="flex flex-wrap items-start justify-start gap-6">
            {siteConfig.social.email.show && (
              <a
                href={siteConfig.social.email.url}
                className="flex items-center gap-2 text-gray-600 dark:text-[#9d9da6] hover:text-gray-900 dark:hover:text-[#e6e6e8] transition-colors"
                rel="noopener noreferrer"
              >
                <Mail className="h-4 w-4" />
                <span className="font-mono text-sm">{siteConfig.contact.email}</span>
              </a>
            )}

            {siteConfig.social.github.show && (
              <a
                href={`${siteConfig.social.github.url}/${siteConfig.social.github.username}`}
                className="flex items-center gap-2 text-gray-600 dark:text-[#9d9da6] hover:text-gray-900 dark:hover:text-[#e6e6e8] transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <SiGithub className="h-4 w-4" />
                <span className="font-mono text-sm">{siteConfig.social.github.url.replace(/^https?:\/\//, '')}/{siteConfig.social.github.username}</span>
              </a>
            )}

            {siteConfig.social.orcid.show && (
              <a
                href={siteConfig.social.orcid.url}
                className="flex items-center gap-2 text-gray-600 dark:text-[#9d9da6] hover:text-gray-900 dark:hover:text-[#e6e6e8] transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <SiOrcid className="h-4 w-4" />
                <span className="font-mono text-sm">{siteConfig.social.orcid.url.split('orcid.org/')[1]}</span>
              </a>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-gray-500 dark:text-[#6e6e80] text-sm font-mono">
              <span dangerouslySetInnerHTML={{ __html: siteConfig.footer.copyright }} />
              <span className="mx-2">|</span>
              <span>{siteConfig.footer.text}</span>
            </div>
            <p className="text-sm text-[#9d9da6] dark:text-[#6e6e80]">
              🚀 {t('openSourceNotice')}{" "}
              <a
                href={`${siteConfig.social.github.url}/${siteConfig.social.github.username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#5e6ad2] dark:text-[#7c8aff] hover:underline"
              >
                {t('openSourceGithub')}
              </a>
              ！
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = 'Footer'; 