"use client";

import { Publication } from "@/interfaces/publication";
import { useState } from "react";
import { LuCopy, LuCheck, LuExternalLink, LuChevronDown } from "react-icons/lu";
import Image from "next/image";
import { siteConfig } from "@/config";

interface PublicationCardProps {
  publication: Publication;
}

type CitationFormat = 'bibtex' | 'apa' | 'mla' | 'chicago';

export default function PublicationCard({ publication }: PublicationCardProps) {
  const [copied, setCopied] = useState(false);
  const [showCitation, setShowCitation] = useState(false);
  const [citationFormat, setCitationFormat] = useState<CitationFormat>('bibtex');

  const generateCitation = (format: CitationFormat): string => {
    const authors = publication.authors.join(", ");
    const firstAuthor = publication.authors[0]?.split(" ").pop() || "";
    
    switch (format) {
      case 'bibtex':
        return publication.bibtex;
      
      case 'apa':
        return `${authors} (${publication.year}). ${publication.title}. ${publication.journal}${publication.volume ? `, ${publication.volume}` : ''}${publication.issue ? `(${publication.issue})` : ''}${publication.pages ? `, ${publication.pages}` : ''}. https://doi.org/${publication.doi}`;
      
      case 'mla':
        return `${authors}. "${publication.title}." ${publication.journal}${publication.volume ? ` ${publication.volume}` : ''}${publication.issue ? `.${publication.issue}` : ''} (${publication.year})${publication.pages ? `: ${publication.pages}` : ''}. Web.`;
      
      case 'chicago':
        return `${authors}. "${publication.title}." ${publication.journal}${publication.volume ? ` ${publication.volume}` : ''}${publication.issue ? `, no. ${publication.issue}` : ''} (${publication.year})${publication.pages ? `: ${publication.pages}` : ''}. https://doi.org/${publication.doi}.`;
      
      default:
        return publication.bibtex;
    }
  };

  const handleCopyCitation = async () => {
    await navigator.clipboard.writeText(generateCitation(citationFormat));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // 生成申请邮件链接
  const generateRequestEmail = () => {
    const defaultSubject = `Request for Materials: ${publication.title}`;
    const defaultBody = `Dear Author(s),

I am writing to request access to the following materials related to your publication:

Title: ${publication.title}
Journal: ${publication.journal}
Year: ${publication.year}
DOI: ${publication.doi}

I am interested in:
[ ] Source code
[ ] Dataset
[ ] Supplementary materials
[ ] Full text

Purpose of request: [Please describe your research purpose]

Thank you for your consideration.

Best regards,`;

    const subject = publication.requestEmail?.subject || defaultSubject;
    const body = publication.requestEmail?.body || defaultBody;

    // 从配置中获取联系邮箱
    const contactEmail = siteConfig.contact.email;

    return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="group border border-[#e6e6e8] dark:border-[#2a2a2e] rounded-xl overflow-hidden hover:border-[#5e6ad2] dark:hover:border-[#7c8aff] hover:shadow-lg transition-all duration-300 bg-white dark:bg-[#1a1a1f]">
      <div className="flex flex-col md:flex-row">
        {/* 论文封面 - 条件渲染 */}
        {publication.coverImage && (
          <div className="md:w-48 h-64 md:h-auto relative bg-gradient-to-br from-[#5e6ad2]/5 dark:from-[#7c8aff]/5 via-[#8e4ec6]/5 dark:via-[#a78bfa]/5 to-[#e5484d]/5 dark:to-[#f87171]/5 flex-shrink-0">
            <Image
              src={publication.coverImage}
              alt={`${publication.title} cover`}
              fill
              className="object-cover"
            />
            {/* 渐变遮罩 */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        )}

        {/* 论文信息 */}
        <div className="flex-1 p-6">
          <h3 className="text-lg font-semibold mb-3 text-[#16161d] dark:text-[#e6e6e8] group-hover:text-[#5e6ad2] dark:group-hover:text-[#7c8aff] transition-colors font-serif">
            {publication.title}
          </h3>

          {/* 徽章区域 */}
          <div className="flex flex-wrap items-center gap-2 mb-3">
            {publication.isIEEETrans && (
              <span className="px-2.5 py-1 bg-[#5e6ad2]/10 dark:bg-[#7c8aff]/10 text-[#5e6ad2] dark:text-[#7c8aff] text-xs font-medium rounded-md">
                IEEE Trans
              </span>
            )}
            {publication.casOrCcf && (
              <span className="px-2.5 py-1 bg-[#e5484d]/10 dark:bg-[#f87171]/10 text-[#e5484d] dark:text-[#f87171] text-xs font-medium rounded-md">
                {publication.casOrCcf}
              </span>
            )}
            {publication.impactFactor && (
              <span className="px-2.5 py-1 bg-[#30a46c]/10 dark:bg-[#34d399]/10 text-[#30a46c] dark:text-[#34d399] text-xs font-medium rounded-md">
                IF: {publication.impactFactor}
              </span>
            )}
            {publication.jcrQuartile && (
              <span className="px-2.5 py-1 bg-[#8e4ec6]/10 dark:bg-[#a78bfa]/10 text-[#8e4ec6] dark:text-[#a78bfa] text-xs font-medium rounded-md">
                JCR {publication.jcrQuartile}
              </span>
            )}
          </div>

          {/* 作者列表 */}
          <p className="text-sm text-[#6e6e80] dark:text-[#9d9da6] mb-2 font-serif">
            {publication.authors.join(", ")}
          </p>

          {/* 期刊信息 */}
          <p className="text-sm text-[#16161d] dark:text-[#e6e6e8] mb-3 font-serif">
            <span className="italic">{publication.journal}</span>
            {publication.volume && `, Vol. ${publication.volume}`}
            {publication.issue && ` (${publication.issue})`}
            {publication.pages && `, pp. ${publication.pages}`}
            {`, ${publication.year}`}
          </p>

          {/* DOI */}
          <div className="flex items-center gap-2 mb-4">
            <a
              href={`https://doi.org/${publication.doi}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#5e6ad2] dark:text-[#7c8aff] hover:text-[#4c5bc4] dark:hover:text-[#6b7aef] flex items-center gap-1 transition-colors font-mono"
            >
              DOI: {publication.doi}
              <LuExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* 摘要 */}
          <p className="text-sm text-[#6e6e80] dark:text-[#9d9da6] mb-4 line-clamp-2 leading-relaxed font-serif">
            {publication.abstract}
          </p>

          {/* 引用按钮 */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setShowCitation(!showCitation)}
              className="px-4 py-2 bg-[#f6f6f7] dark:bg-[#0a0a0b] hover:bg-[#e6e6e8] dark:hover:bg-[#2a2a2e] text-[#16161d] dark:text-[#e6e6e8] transition-all duration-200 text-sm font-medium rounded-lg flex items-center gap-2"
            >
              <LuCopy className="w-4 h-4" />
              Cite
              <LuChevronDown className={`w-4 h-4 transition-transform duration-200 ${showCitation ? 'rotate-180' : ''}`} />
            </button>

            {/* 申请资源按钮 */}
            {publication.requestEmail?.enabled && (
              <a
                href={generateRequestEmail()}
                className="px-4 py-2 bg-[#5e6ad2] dark:bg-[#7c8aff] hover:bg-[#4c5bc7] dark:hover:bg-[#6b7aef] text-white transition-all duration-200 text-sm font-medium rounded-lg flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Request Materials
              </a>
            )}
          </div>

            {/* 引用格式选择和内容 */}
            {showCitation && (
              <div className="border border-[#e6e6e8] dark:border-[#2a2a2e] rounded-lg p-4 bg-[#fafafa] dark:bg-[#0a0a0b] space-y-3 mt-3">
                {/* 格式选择 */}
                <div className="flex flex-wrap gap-2">
                  {(['bibtex', 'apa', 'mla', 'chicago'] as CitationFormat[]).map((format) => (
                    <button
                      key={format}
                      onClick={() => setCitationFormat(format)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-200 ${
                        citationFormat === format
                          ? 'bg-[#5e6ad2] dark:bg-[#7c8aff] text-white'
                          : 'bg-white dark:bg-[#1a1a1f] text-[#6e6e80] dark:text-[#9d9da6] hover:bg-[#e6e6e8] dark:hover:bg-[#2a2a2e]'
                      }`}
                    >
                      {format.toUpperCase()}
                    </button>
                  ))}
                </div>

                {/* 引用内容 */}
                <div className="relative">
                  <pre className="text-xs text-[#16161d] dark:text-[#e6e6e8] bg-white dark:bg-[#1a1a1f] p-3 rounded-md border border-[#e6e6e8] dark:border-[#2a2a2e] overflow-x-auto font-mono whitespace-pre-wrap break-words">
                    {generateCitation(citationFormat)}
                  </pre>
                  <button
                    onClick={handleCopyCitation}
                    className="absolute top-2 right-2 p-2 bg-[#f6f6f7] dark:bg-[#0a0a0b] hover:bg-[#e6e6e8] dark:hover:bg-[#2a2a2e] rounded-md transition-colors"
                    title="Copy citation"
                  >
                    {copied ? (
                      <LuCheck className="w-4 h-4 text-[#30a46c] dark:text-[#34d399]" />
                    ) : (
                      <LuCopy className="w-4 h-4 text-[#6e6e80] dark:text-[#9d9da6]" />
                    )}
                  </button>
                </div>
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
