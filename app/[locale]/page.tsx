import { getAllPosts, getAllTags, getAllCategories } from "@/lib/api";
import { getTranslations } from 'next-intl/server';
import HomeClient from "./home-client";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations('home');
  const tButtons = await getTranslations('buttons');

  const allPosts = await getAllPosts();
  const allTags = await getAllTags();
  const allCategories = await getAllCategories();

  // 预先获取所有需要的翻译
  const translations = {
    greeting: t('greeting'),
    bioTitle: t('bio.title'),
    postsTitle: t('posts.title'),
    resume: tButtons('resume'),
  };

  return (
    <HomeClient
      locale={locale}
      allPosts={allPosts}
      allTags={allTags}
      allCategories={allCategories}
      translations={translations}
    />
  );
}
