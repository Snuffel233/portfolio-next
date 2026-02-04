"use client";

import { Resource, ResourceType } from "@/interfaces/resource";
import { useTranslations } from 'next-intl';
import { getLocalizedString } from "@/lib/i18n-utils";

import { PDF, MicrosoftExcel, MicrosoftWord, VisualStudioCode, MicrosoftPowerPoint  } from "@ridemountainpig/svgl-react";
import { LuDownload } from "react-icons/lu";
import Image from "next/image";

type ResourcesSectionProps = {
  resources: Resource[];
  locale: string;
};

const getResourceIcon = (type: ResourceType) => {
  const iconClass = "w-6 h-6";
  
  switch (type) {
    case 'powerpoint':
      return <MicrosoftPowerPoint className={`${iconClass} text-[#d24726]`} />;
    case 'pdf':
      return <PDF className={`${iconClass} text-[#f40f02]`} />;
    case 'word':
      return <MicrosoftWord className={`${iconClass} text-[#2b579a]`} />;
    case 'excel':
      return <MicrosoftExcel className={`${iconClass} text-[#217346]`} />;
    case 'vscode':
      return <VisualStudioCode className={`${iconClass} text-[#007acc]`} />;
    default:
      return <LuDownload className={`${iconClass} text-[#6e6e80]`} />;
  }
};

export default function ResourcesSection({ 
  resources, 
  locale,
}: ResourcesSectionProps) {
  const t = useTranslations('home.resources');
  const lang = locale as 'en' | 'zh';

  return (
    <section id="resources" className="w-full py-4 scroll-mt-20">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-[#16161d] dark:text-[#e6e6e8] flex items-center gap-2">
          <span>📦</span>
          <span>{t('title')}</span>
        </h2>
      </div>

      <div className="relative -mx-4">
        {/* Left gradient mask */}
        <div className="absolute left-0 top-0 bottom-4 w-12 bg-gradient-to-r from-[#fcfcfc] dark:from-[#16161d] to-transparent pointer-events-none z-10" />
        
        {/* Right gradient mask */}
        <div className="absolute right-0 top-0 bottom-4 w-12 bg-gradient-to-l from-[#fcfcfc] dark:from-[#16161d] to-transparent pointer-events-none z-10" />
        
        <div className="overflow-x-auto pb-4 px-4 scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <div className="flex gap-4 min-w-max">
          {resources.map((resource) => (
            <div
              key={resource.id}
              className="group border rounded-lg border-[#e6e6e8] dark:border-[#2a2a2e] bg-white dark:bg-[#1a1a1f] hover:border-[#5e6ad2]/30 dark:hover:border-[#7c8aff]/30 transition-all duration-200 w-80 flex-shrink-0"
            >
              <div className="flex flex-col gap-4 p-4 h-full">
                {/* Folder icon */}
                <div className="relative flex-shrink-0 w-20 h-16 mx-auto">
                  <Image
                    src="/Folder.svg"
                    alt="Folder"
                    width={80}
                    height={64}
                    className="w-full h-full object-contain"
                  />
                  {/* File type icon overlay */}
                  <div className="absolute inset-x-0 bottom-4 flex items-center justify-center">
                    {getResourceIcon(resource.type)}
                  </div>
                </div>

                {/* 内容区域 */}
                <div className="flex-1 text-center">
                  <h3 className="text-base font-semibold text-[#16161d] dark:text-[#e6e6e8] mb-2">
                    {getLocalizedString(resource.title, lang)}
                  </h3>
                  <p className="text-sm text-[#6e6e80] dark:text-[#9d9da6] line-clamp-3">
                    {getLocalizedString(resource.description, lang)}
                  </p>
                </div>

                {/* 下载按钮 */}
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-4 py-2 bg-[#5e6ad2] dark:bg-[#7c8aff] text-white hover:bg-[#4e5ac2] dark:hover:bg-[#6c7aef] transition-all duration-200 text-sm font-medium rounded-lg shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
                >
                  <LuDownload className="w-4 h-4" />
                  <span>{t('download')}</span>
                </a>
              </div>
            </div>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
