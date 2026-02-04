import { getAllPosts, getPostBySlug } from "@/lib/api";
import { notFound } from "next/navigation";
import Link from "next/link";
import PostContent from "./post-content";

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}) {
  const { slug, locale } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return notFound();
  }

  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-white via-[#fafafa] to-white dark:from-[#0a0a0b] dark:via-[#16161d] dark:to-[#0a0a0b]">
      <div className="max-w-7xl mx-auto pt-20 lg:pt-28 px-4">
        {/* 返回按钮 */}
        <Link
          href={`/${locale}`}
          className="inline-flex items-center gap-2 text-sm text-[#6e6e80] dark:text-[#9d9da6] hover:text-[#5e6ad2] dark:hover:text-[#7c8aff] transition-colors mb-8"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          返回首页
        </Link>

        <PostContent post={post} />
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  const posts = await getAllPosts();

  return posts.map((post) => ({
    slug: post.slug,
  }));
}
