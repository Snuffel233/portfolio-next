/**
 * 最新动态配置
 */

import { NewsItem } from "@/interfaces/news";

export const newsConfig = {
    enabled: true,
    maxItems: 10, // 最多显示的动态数量
    data: [
        {
            id: "news-1",
            date: "2025-01",
            type: "award",
            refId: "test-award-1", // 引用奖项 ID
        },
        {
            id: "news-2",
            date: "2024-12",
            type: "publication",
            refId: "test-publication-1", // 引用论文 ID
        },
    ] satisfies NewsItem[],
};
