import { getAllCategories, getPostsByCategory } from "@/lib/api";
import PostPreview from "@/components/post-preview";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function CategoryPage({ 
  params 
}: { 
  params: Promise<{ category: string; locale: string }> 
}) {
  const { category: categoryParam, locale } = await params;
  const category = decodeURIComponent(categoryParam);
  const posts = await getPostsByCategory(category);

  if (!posts || posts.length === 0) {
    return notFound();
  }

  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-white via-[#fafafa] to-white dark:from-[#0a0a0b] dark:via-[#16161d] dark:to-[#0a0a0b]">
      <div className="max-w-7xl mx-auto pt-20 lg:pt-28 px-4 pb-16">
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

        {/* 页面标题 */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <span className="px-3 py-1 text-sm font-medium rounded-full bg-[#5e6ad2]/10 dark:bg-[#7c8aff]/10 text-[#5e6ad2] dark:text-[#7c8aff]">
              {category}
            </span>
            <span className="text-sm text-[#9d9da6] dark:text-[#6e6e80]">
              {posts.length} 篇文章
            </span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-[#16161d] dark:text-[#e6e6e8]">
            分类：{category}
          </h1>
        </div>

        {/* 文章列表 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <PostPreview
              key={post.slug}
              title={post.title}
              coverImage={post.coverImage}
              date={post.date}
              author={post.author}
              slug={post.slug}
              excerpt={post.excerpt}
              content={post.content}
              ogImage={post.ogImage}
              readingTime={post.readingTime}
              category={post.category}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  const categories = await getAllCategories();
  return categories.map((category) => ({
    category: category,
  }));
}
