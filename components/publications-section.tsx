import { Publication } from "@/interfaces/publication";
import PublicationCard from "./publication-card";
import { useTranslations } from 'next-intl';
import { siteConfig } from "@/config";

interface PublicationsSectionProps {
  publications: Publication[];
}

export default function PublicationsSection({
  publications,
}: PublicationsSectionProps) {
  const t = useTranslations('home.publications');
  
  if (publications.length === 0) return null;

  const displayStyle = siteConfig.publications.displayStyle;

  return (
    <section id="publications" className="w-full py-4 scroll-mt-20">
      <h2 className="text-2xl font-semibold mb-8 text-[#16161d] dark:text-[#e6e6e8] flex items-center gap-2 transition-colors duration-300">
        <span>📚</span>
        <span>{t('title')}</span>
      </h2>
      
      {displayStyle === "card" ? (
        <div className="space-y-6">
          {publications.map((publication) => (
            <PublicationCard key={publication.id} publication={publication} />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {publications.map((publication, index) => (
            <div 
              key={publication.id}
              className="group flex gap-3 text-sm leading-relaxed"
            >
              {/* IEEE 序号 */}
              <span className="text-[#6e6e80] dark:text-[#9d9da6] font-medium flex-shrink-0">
                [{index + 1}]
              </span>

              {/* 引用内容 */}
              <div className="flex-1">
                <p className="text-[#3d3d4e] dark:text-[#b4b4be] transition-colors duration-300">
                  {/* 作者列表 */}
                  {publication.authors.map((author, idx) => {
                    // IEEE 格式：姓在前，名缩写
                    const isYiYuan = author === "Yi Yuan";
                    const formattedAuthor = isYiYuan ? (
                      <span key={idx} className="font-semibold text-[#16161d] dark:text-[#e6e6e8]">
                        Y. Yuan
                      </span>
                    ) : (
                      <span key={idx}>
                        {author.split(' ').map((part, i) => 
                          i === author.split(' ').length - 1 ? part : part[0] + '.'
                        ).join(' ')}
                      </span>
                    );
                    
                    return (
                      <span key={idx}>
                        {formattedAuthor}
                        {idx < publication.authors.length - 1 && ", "}
                      </span>
                    );
                  })}
                  {", "}
                  
                  {/* 标题 */}
                  <span className="group-hover:text-[#5e6ad2] dark:group-hover:text-[#7c8aff] transition-colors duration-200">
                    "{publication.title},"
                  </span>
                  {" "}
                  
                  {/* 期刊信息 */}
                  <span className="italic">
                    {publication.journal}
                  </span>
                  {publication.volume && `, vol. ${publication.volume}`}
                  {publication.issue && `, no. ${publication.issue}`}
                  {publication.pages && `, pp. ${publication.pages}`}
                  {publication.year && `, ${publication.year}`}
                  .
                  
                  {/* DOI */}
                  {publication.doi && (
                    <>
                      {" "}
                      <a
                        href={`https://doi.org/${publication.doi}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#5e6ad2] dark:text-[#7c8aff] hover:underline"
                      >
                        doi: {publication.doi}
                      </a>
                    </>
                  )}
                </p>

                {/* 学术指标标签 */}
                {(publication.casOrCcf || publication.jcrQuartile || publication.impactFactor) && (
                  <div className="flex flex-wrap items-center gap-2 mt-2">
                    {publication.casOrCcf && (
                      <span className="px-2 py-0.5 bg-[#5e6ad2]/10 dark:bg-[#7c8aff]/10 text-[#5e6ad2] dark:text-[#7c8aff] text-xs rounded">
                        {publication.casOrCcf}
                      </span>
                    )}
                    {publication.jcrQuartile && (
                      <span className="px-2 py-0.5 bg-[#f59e0b]/10 dark:bg-[#fbbf24]/10 text-[#f59e0b] dark:text-[#fbbf24] text-xs rounded">
                        JCR {publication.jcrQuartile}
                      </span>
                    )}
                    {publication.impactFactor && (
                      <span className="px-2 py-0.5 bg-[#10b981]/10 dark:bg-[#34d399]/10 text-[#10b981] dark:text-[#34d399] text-xs rounded">
                        IF {publication.impactFactor}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
