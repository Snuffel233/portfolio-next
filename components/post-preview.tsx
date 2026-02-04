import { Post } from "@/interfaces/post";
import Link from "next/link";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { format } from "date-fns";
import { Box, Pin, ArrowRight } from "lucide-react";
import Prism from "./background/Prism";
import PrismaticBurst from "./background/PrismaticBurst";
import { useMemo } from "react";
import { siteConfig } from "@/config";

export default function PostPreview({
  title,
  coverImage,
  date,
  excerpt,
  author,
  slug,
  category,
}: Post) {
  // 根据 slug 计算 hash，用于选择默认封面图和背景类型
  const slugHash = useMemo(() => {
    return slug.split("").reduce((acc, char) => {
      return char.charCodeAt(0) + ((acc << 5) - acc);
    }, 0);
  }, [slug]);

  // 获取封面图：优先使用文章自身的封面图，否则根据 slug 从默认封面图数组中选择
  const displayCoverImage = useMemo(() => {
    if (coverImage) return coverImage;
    const defaults = siteConfig.posts.defaultCoverImages;
    if (!defaults || defaults.length === 0) return undefined;
    return defaults[Math.abs(slugHash) % defaults.length];
  }, [coverImage, slugHash]);

  // 随机选择背景组件(使用slug作为种子保证同一文章的背景一致)
  const backgroundType = Math.abs(slugHash) % 2;

  return (
    <div className="group border border-[#e6e6e8] dark:border-[#2a2a2e] rounded-xl bg-white dark:bg-[#1a1a1f] overflow-hidden hover:border-[#5e6ad2] dark:hover:border-[#7c8aff] hover:shadow-lg transition-all duration-300">
      <div className="relative h-48 w-full bg-gradient-to-br from-[#5e6ad2]/10 dark:from-[#7c8aff]/10 to-[#8e4ec6]/10 dark:to-[#a78bfa]/10">
        {displayCoverImage && (
          <Image
            src={displayCoverImage}
            alt={`Cover Image for ${title}`}
            fill
            className="object-cover"
          />
        )}
        {!displayCoverImage && backgroundType === 0 && (
          <Prism animationType="3drotate" />
        )}
        {!displayCoverImage && backgroundType === 1 && (
          <div className="w-full h-full bg-gradient-to-br from-[#5e6ad2] dark:from-[#7c8aff] to-[#8e4ec6] dark:to-[#a78bfa]">
            <PrismaticBurst />
          </div>
        )}
        <div className="absolute inset-0 flex h-full w-full items-start justify-between bg-gradient-to-b from-black/20 to-transparent p-4">
          <Link
            href={`/authors/${author.name}`}
            className="flex items-center space-x-2 bg-white/90 dark:bg-[#1a1a1f]/90 backdrop-blur-sm rounded-full px-3 py-1.5"
          >
            <Avatar className="h-5 w-5">
              <AvatarImage src={author.picture} alt={author.name} />
              <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="text-xs font-medium text-[#16161d] dark:text-[#e6e6e8]">{author.name}</div>
          </Link>
          {category && (
            <Link
              href={`/categories/${category}`}
              className="flex items-center space-x-1 rounded-full bg-white/90 dark:bg-[#1a1a1f]/90 backdrop-blur-sm px-3 py-1.5"
            >
              <Box className="h-3.5 w-3.5 text-[#5e6ad2] dark:text-[#7c8aff]" />
              <div className="text-xs font-medium text-[#16161d] dark:text-[#e6e6e8]">{category}</div>
            </Link>
          )}
        </div>
      </div>
      <div className="p-5 space-y-3">
        <div className="text-xs text-[#6e6e80] dark:text-[#9d9da6]">
          <time dateTime={date}>
            {format(new Date(date), "MMM dd, yyyy")}
          </time>
        </div>
        <Link href={`/posts/${slug}`}>
          <h3 className="text-xl line-clamp-1 font-semibold text-[#16161d] dark:text-[#e6e6e8] group-hover:text-[#5e6ad2] dark:group-hover:text-[#7c8aff] transition-colors">
            {title}
          </h3>
        </Link>
        <p className="line-clamp-2 text-sm text-[#6e6e80] dark:text-[#9d9da6] leading-relaxed">
          {excerpt}
        </p>
        <Link
          href={`/posts/${slug}`}
          className="inline-flex items-center space-x-1 text-sm text-[#5e6ad2] dark:text-[#7c8aff] hover:text-[#4c5bc4] dark:hover:text-[#6b7aef] font-medium transition-colors pt-2"
        >
          <span>Read more</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
