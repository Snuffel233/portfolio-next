"use client";

import { Post } from "@/interfaces/post";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config";

export type BannerStyle = 'default' | 'overlay' | 'minimal' | 'cards';

type BannerCarouselProps = {
    posts: Post[];
    locale: string;
    autoPlay?: boolean;
    interval?: number;
    style?: BannerStyle;
};

export default function BannerCarousel({
    posts,
    locale,
    autoPlay = true,
    interval = 5000,
    style = 'default',
}: BannerCarouselProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    const nextSlide = useCallback(() => {
        setCurrentIndex((prev) => (prev + 1) % posts.length);
    }, [posts.length]);

    const prevSlide = useCallback(() => {
        setCurrentIndex((prev) => (prev - 1 + posts.length) % posts.length);
    }, [posts.length]);

    const goToSlide = (index: number) => {
        setCurrentIndex(index);
    };

    // 自动轮播
    useEffect(() => {
        if (!autoPlay || isPaused || posts.length <= 1) return;

        const timer = setInterval(nextSlide, interval);
        return () => clearInterval(timer);
    }, [autoPlay, isPaused, interval, nextSlide, posts.length]);

    if (posts.length === 0) return null;

    const currentPost = posts[currentIndex];

    // 根据 slug 计算 hash，用于选择默认封面图
    const getDisplayCover = (post: Post) => {
        if (post.coverImage) return post.coverImage;
        const slugHash = post.slug.split("").reduce((acc, char) => {
            return char.charCodeAt(0) + ((acc << 5) - acc);
        }, 0);
        const defaults = siteConfig.posts.defaultCoverImages;
        if (!defaults || defaults.length === 0) return undefined;
        return defaults[Math.abs(slugHash) % defaults.length];
    };

    const displayCoverImage = getDisplayCover(currentPost);

    // ==================== 样式: default ====================
    const renderDefaultStyle = () => (
        <div
            className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#5e6ad2]/5 to-[#7c8aff]/5 dark:from-[#5e6ad2]/10 dark:to-[#7c8aff]/10"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentPost.slug}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                >
                    <Link href={`/${locale}/posts/${currentPost.slug}`} className="block group">
                        <div className="flex flex-col md:flex-row">
                            {/* 左侧封面图 */}
                            <div className="relative w-full md:w-2/5 h-48 md:h-64 flex-shrink-0">
                                {displayCoverImage ? (
                                    <Image
                                        src={displayCoverImage}
                                        alt={currentPost.title}
                                        fill
                                        className="object-cover rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none"
                                    />
                                ) : (
                                    <div className="w-full h-full bg-gradient-to-br from-[#5e6ad2] to-[#7c8aff] rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none flex items-center justify-center">
                                        <span className="text-white text-6xl">📝</span>
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-white/50 dark:to-[#16161d]/50 hidden md:block rounded-l-2xl" />
                            </div>

                            {/* 右侧内容 */}
                            <div className="flex-1 p-6 md:p-8 flex flex-col justify-center">
                                {currentPost.category && (
                                    <span className="inline-block self-start px-3 py-1 text-xs font-medium rounded-full bg-[#5e6ad2]/10 dark:bg-[#7c8aff]/10 text-[#5e6ad2] dark:text-[#7c8aff] mb-3">
                                        {currentPost.category}
                                    </span>
                                )}
                                <h2 className="text-xl md:text-2xl font-bold text-[#16161d] dark:text-[#e6e6e8] mb-3 group-hover:text-[#5e6ad2] dark:group-hover:text-[#7c8aff] transition-colors line-clamp-2">
                                    {currentPost.title}
                                </h2>
                                <p className="text-sm md:text-base text-[#6e6e80] dark:text-[#9d9da6] line-clamp-2 mb-4">
                                    {currentPost.excerpt}
                                </p>
                                <div className="flex items-center gap-4 text-sm text-[#9d9da6] dark:text-[#6e6e80]">
                                    <span>
                                        {new Date(currentPost.date).toLocaleDateString("zh-CN", {
                                            year: "numeric",
                                            month: "short",
                                            day: "numeric",
                                        })}
                                    </span>
                                    <span>·</span>
                                    <span>{currentPost.readingTime?.text || "5 min read"}</span>
                                </div>
                            </div>
                        </div>
                    </Link>
                </motion.div>
            </AnimatePresence>
        </div>
    );

    // ==================== 样式: overlay ====================
    const renderOverlayStyle = () => (
        <div
            className="relative overflow-hidden rounded-2xl h-80 md:h-96"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentPost.slug}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="absolute inset-0"
                >
                    <Link href={`/${locale}/posts/${currentPost.slug}`} className="block group h-full">
                        {/* 背景图 */}
                        {displayCoverImage ? (
                            <Image
                                src={displayCoverImage}
                                alt={currentPost.title}
                                fill
                                className="object-cover"
                            />
                        ) : (
                            <div className="w-full h-full bg-gradient-to-br from-[#5e6ad2] to-[#7c8aff]" />
                        )}

                        {/* 渐变遮罩 */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                        {/* 内容 */}
                        <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10 pb-16">
                            {currentPost.category && (
                                <span className="inline-block self-start px-3 py-1 text-xs font-medium rounded-full bg-white/20 backdrop-blur-sm text-white mb-3">
                                    {currentPost.category}
                                </span>
                            )}
                            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 group-hover:text-[#7c8aff] transition-colors line-clamp-2">
                                {currentPost.title}
                            </h2>
                            <p className="text-sm md:text-base text-white/80 line-clamp-2 mb-4 max-w-2xl">
                                {currentPost.excerpt}
                            </p>
                            <div className="flex items-center gap-4 text-sm text-white/60">
                                <span>
                                    {new Date(currentPost.date).toLocaleDateString("zh-CN", {
                                        year: "numeric",
                                        month: "short",
                                        day: "numeric",
                                    })}
                                </span>
                                <span>·</span>
                                <span>{currentPost.readingTime?.text || "5 min read"}</span>
                            </div>
                        </div>
                    </Link>
                </motion.div>
            </AnimatePresence>
        </div>
    );

    // ==================== 样式: minimal ====================
    const renderMinimalStyle = () => (
        <div
            className="relative overflow-hidden rounded-xl border border-[#e6e6e8] dark:border-[#2a2a2e] bg-white dark:bg-[#1a1a1f]"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentPost.slug}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                    <Link href={`/${locale}/posts/${currentPost.slug}`} className="block group">
                        <div className="flex items-center gap-4 p-4">
                            {/* 小封面图 */}
                            <div className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden">
                                {displayCoverImage ? (
                                    <Image
                                        src={displayCoverImage}
                                        alt={currentPost.title}
                                        fill
                                        className="object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full bg-gradient-to-br from-[#5e6ad2] to-[#7c8aff] flex items-center justify-center">
                                        <span className="text-white text-2xl">📝</span>
                                    </div>
                                )}
                            </div>

                            {/* 内容 */}
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                    {currentPost.category && (
                                        <span className="text-xs font-medium text-[#5e6ad2] dark:text-[#7c8aff]">
                                            {currentPost.category}
                                        </span>
                                    )}
                                    <span className="text-xs text-[#9d9da6]">
                                        {new Date(currentPost.date).toLocaleDateString("zh-CN", {
                                            month: "short",
                                            day: "numeric",
                                        })}
                                    </span>
                                </div>
                                <h2 className="text-base font-semibold text-[#16161d] dark:text-[#e6e6e8] group-hover:text-[#5e6ad2] dark:group-hover:text-[#7c8aff] transition-colors line-clamp-1">
                                    {currentPost.title}
                                </h2>
                                <p className="text-sm text-[#6e6e80] dark:text-[#9d9da6] line-clamp-1 mt-1">
                                    {currentPost.excerpt}
                                </p>
                            </div>

                            {/* 箭头 */}
                            <svg className="w-5 h-5 text-[#9d9da6] group-hover:text-[#5e6ad2] dark:group-hover:text-[#7c8aff] transition-colors flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </div>
                    </Link>
                </motion.div>
            </AnimatePresence>
        </div>
    );

    // ==================== 样式: cards ====================
    const renderCardsStyle = () => (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {posts.slice(0, 3).map((post, index) => {
                const cover = getDisplayCover(post);
                return (
                    <motion.div
                        key={post.slug}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                        <Link href={`/${locale}/posts/${post.slug}`} className="block group">
                            <div className="relative h-48 rounded-xl overflow-hidden">
                                {cover ? (
                                    <Image src={cover} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
                                ) : (
                                    <div className="w-full h-full bg-gradient-to-br from-[#5e6ad2] to-[#7c8aff]" />
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                                <div className="absolute bottom-0 left-0 right-0 p-4">
                                    {post.category && (
                                        <span className="inline-block px-2 py-0.5 text-xs font-medium rounded bg-white/20 backdrop-blur-sm text-white mb-2">
                                            {post.category}
                                        </span>
                                    )}
                                    <h3 className="text-sm font-semibold text-white line-clamp-2 group-hover:text-[#7c8aff] transition-colors">
                                        {post.title}
                                    </h3>
                                </div>
                            </div>
                        </Link>
                    </motion.div>
                );
            })}
        </div>
    );

    // ==================== 导航按钮 ====================
    const renderNavButtons = (theme: 'default' | 'light' = 'default') => {
        if (posts.length <= 1) return null;

        const buttonClass = theme === 'light'
            ? "w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/40 transition-all"
            : "w-10 h-10 rounded-full bg-white/80 dark:bg-[#1a1a1f]/80 backdrop-blur-sm flex items-center justify-center text-[#6e6e80] dark:text-[#9d9da6] hover:text-[#5e6ad2] dark:hover:text-[#7c8aff] hover:bg-white dark:hover:bg-[#1a1a1f] transition-all shadow-lg";

        return (
            <>
                <button
                    onClick={(e) => { e.stopPropagation(); e.preventDefault(); prevSlide(); }}
                    className={`absolute left-4 top-1/2 -translate-y-1/2 ${buttonClass}`}
                    aria-label="Previous slide"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>
                <button
                    onClick={(e) => { e.stopPropagation(); e.preventDefault(); nextSlide(); }}
                    className={`absolute right-4 top-1/2 -translate-y-1/2 ${buttonClass}`}
                    aria-label="Next slide"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </>
        );
    };

    // ==================== 指示器（含导航按钮）====================
    const renderIndicators = () => {
        if (posts.length <= 1 || style === 'cards') return null;

        const isOverlay = style === 'overlay';
        const containerClass = isOverlay
            ? "absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3 z-10"
            : "flex justify-center items-center gap-3 mt-4";
        const buttonClass = isOverlay
            ? "w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/40 transition-all"
            : "w-8 h-8 rounded-full bg-[#f6f6f7] dark:bg-[#2a2a2e] flex items-center justify-center text-[#6e6e80] dark:text-[#9d9da6] hover:text-[#5e6ad2] dark:hover:text-[#7c8aff] hover:bg-[#e6e6e8] dark:hover:bg-[#3a3a3e] transition-all";
        const dotActiveClass = isOverlay
            ? "bg-white w-6"
            : "bg-[#5e6ad2] dark:bg-[#7c8aff] w-6";
        const dotInactiveClass = isOverlay
            ? "bg-white/40 hover:bg-white/60"
            : "bg-[#e6e6e8] dark:bg-[#2a2a2e] hover:bg-[#9d9da6] dark:hover:bg-[#6e6e80]";

        return (
            <div className={containerClass}>
                {/* 上一个按钮 */}
                <button
                    onClick={(e) => { e.stopPropagation(); prevSlide(); }}
                    className={buttonClass}
                    aria-label="Previous slide"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>

                {/* 指示点 */}
                <div className="flex items-center gap-2">
                    {posts.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index)}
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentIndex ? dotActiveClass : dotInactiveClass
                                }`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>

                {/* 下一个按钮 */}
                <button
                    onClick={(e) => { e.stopPropagation(); nextSlide(); }}
                    className={buttonClass}
                    aria-label="Next slide"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </div>
        );
    };

    // ==================== 根据样式渲染 ====================
    const renderBanner = () => {
        switch (style) {
            case 'overlay':
                return renderOverlayStyle();
            case 'minimal':
                return renderMinimalStyle();
            case 'cards':
                return renderCardsStyle();
            default:
                return renderDefaultStyle();
        }
    };

    return (
        <section className="relative w-full mb-12">
            {style === 'overlay' ? (
                <div className="relative">
                    {renderOverlayStyle()}
                    {renderIndicators()}
                </div>
            ) : (
                <>
                    {renderBanner()}
                    {renderIndicators()}
                </>
            )}
        </section>
    );
}
