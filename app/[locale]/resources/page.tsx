import { getTranslations } from 'next-intl/server';
import { Resource } from "@/interfaces/resource";
import { PDF, MicrosoftExcel, MicrosoftWord, VisualStudioCode, MicrosoftPowerPoint } from "@ridemountainpig/svgl-react";
import { LuDownload } from "react-icons/lu";
import Image from "next/image";
import { getLocalizedString } from "@/lib/i18n-utils";

// 临时数据，你可以后续从配置文件或API获取
const resources: Resource[] = [
  // 在这里添加你的资源数据
];

const getResourceIcon = (type: string) => {
  const iconClass = "w-8 h-8";
  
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

export default async function ResourcesPage({
  params: { locale }
}: {
  params: { locale: string }
}) {
  const t = await getTranslations('home.resources');
  const lang = locale as 'en' | 'zh';

  return (
    <div className="max-w-7xl mx-auto px-4 pt-20 lg:pt-32 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#16161d] dark:text-[#e6e6e8] flex items-center gap-3">
          <span>📦</span>
          <span>{t('title')}</span>
        </h1>
        <p className="mt-2 text-[#6e6e80] dark:text-[#9d9da6]">
          {locale === 'zh' ? '下载我分享的各类资源文件' : 'Download various resources I share'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {resources.map((resource) => (
          <div
            key={resource.id}
            className="group border rounded-lg border-[#e6e6e8] dark:border-[#2a2a2e] bg-white dark:bg-[#1a1a1f] hover:border-[#5e6ad2]/30 dark:hover:border-[#7c8aff]/30 transition-all duration-200 hover:shadow-lg"
          >
            <div className="flex flex-col gap-4 p-6 h-full">
              {/* Folder icon */}
              <div className="relative flex-shrink-0 w-24 h-20 mx-auto">
                <Image
                  src="/Folder.svg"
                  alt="Folder"
                  width={96}
                  height={80}
                  className="w-full h-full object-contain"
                />
                {/* File type icon overlay */}
                <div className="absolute inset-x-0 bottom-5 flex items-center justify-center">
                  {getResourceIcon(resource.type)}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 text-center">
                <h3 className="text-lg font-semibold text-[#16161d] dark:text-[#e6e6e8] mb-2">
                  {getLocalizedString(resource.title, lang)}
                </h3>
                <p className="text-sm text-[#6e6e80] dark:text-[#9d9da6]">
                  {getLocalizedString(resource.description, lang)}
                </p>
              </div>

              {/* Download button */}
              <a
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#5e6ad2] dark:bg-[#7c8aff] text-white hover:bg-[#4e5ac2] dark:hover:bg-[#6c7aef] transition-all duration-200 text-sm font-medium rounded-lg shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
              >
                <LuDownload className="w-4 h-4" />
                <span>{t('download')}</span>
              </a>
            </div>
          </div>
        ))}
      </div>

      {resources.length === 0 && (
        <div className="text-center py-12 text-[#6e6e80] dark:text-[#9d9da6]">
          {locale === 'zh' ? '暂无资源' : 'No resources available'}
        </div>
      )}
    </div>
  );
}
