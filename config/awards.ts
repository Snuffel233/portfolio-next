/**
 * 荣誉奖项配置
 */

import { Award } from "@/interfaces/award";

export const awardsConfig = {
    enabled: true,
    data: [
        {
            id: "test-award-1",
            description: {
                zh: "测试奖项 1",
                en: "Test Award 1"
            },
            level: {
                zh: "国家级",
                en: "National"
            },
            date: "2025.12",
            certificateNo: "TEST2025001",
            verifyUrl: "https://example.com",
        },
        {
            id: "test-award-2",
            description: {
                zh: "测试奖项 2",
                en: "Test Award 2"
            },
            level: {
                zh: "省级",
                en: "Provincial"
            },
            date: "2025.10",
        },
    ] as Award[],
};
