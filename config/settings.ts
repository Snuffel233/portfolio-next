/**
 * 网站设置配置
 * 包括评论、板块显示、导航、SEO等
 */

export const settingsConfig = {
    // ==================== Footer 设置 ====================
    footer: {
        // 版权说明，支持 HTML
        copyright: `&copy; ${new Date().getFullYear()} John Doe. All rights reserved.`,
        // 底部文字说明，例如 "Designed & Built by Alkaid"
        text: 'Designed & Built by John Doe',
    },

    // ==================== 评论系统 ====================
    comments: {
        enabled: true,
        provider: 'utterances' as const,
        utterances: {
            repo: 'testuser/portfolio-comments', // GitHub 仓库，格式：owner/repo
            issueTerm: 'pathname' as const, // issue 关联方式
            label: 'comment', // 可选的 issue 标签
        },
    },

    // ==================== 板块显示控制（顺序即数组顺序）====================
    sections: [
        {
            id: 'banner',
            show: true,
            // Banner 专属配置
            style: 'overlay' as const, // 样式：'default' | 'overlay' | 'minimal' | 'cards'
            featuredPostSlugs: ['test-post-1', 'test-post-2'],
            autoPlay: true,
            interval: 5000,
        },
        { id: 'bio', show: true },
        { id: 'news', show: true },
        { id: 'publications', show: true },
        { id: 'projects', show: true },
        { id: 'awards', show: true },
        { id: 'education', show: true },
        { id: 'posts', show: true },
        { id: 'resources', show: true },
    ],

    // ==================== 博客文章 ====================
    posts: {
        enabled: true,
        showExcerpt: true,
        showReadingTime: true,
        showCategory: true,
        showCoverImage: true,
        postsPerPage: 10,
        // 文章默认封面图，当文章未设置 coverImage 时根据文章 slug 计算随机选择
        defaultCoverImages: [
            '/banner/1.png',
            '/banner/2.png',
        ],
        // 文章过时提醒配置
        outdatedNotice: {
            enabled: true,
            thresholdDays: 365, // 超过多少天显示过时提醒
            message: '本文最后更新于 {days} 天前，部分内容可能已过时，请注意甄别。',
        },
    },

    // ==================== 导航栏设置 ====================
    navigation: {
        showLanguageSwitcher: true,
        defaultLocale: "en",
        locales: ["en", "zh"],
    },

    // ==================== SEO 设置 ====================
    seo: {
        title: "John Doe's Portfolio",
        description: "Personal portfolio and blog of John Doe",
        keywords: ["portfolio", "blog", "test", "demo"],
    },
};
