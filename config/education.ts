/**
 * 教育经历配置
 */

import { Education } from "@/interfaces/education";

export const educationConfig = {
    enabled: true,
    showGPA: true,
    showDescription: true,
    data: [
        {
            id: "test-university",
            school: {
                zh: "测试理工大学",
                en: "Test University of Technology",
            },
            logo: "/logos/test.png", // 学校 logo 路径
            degree: {
                zh: "学士",
                en: "Bachelor's Degree",
            },
            major: {
                zh: "计算机科学",
                en: "Computer Science",
            },
            period: "2020 - 2024",
            location: {
                zh: "中国城市",
                en: "City, Country",
            },
            description: {
                zh: "计算机学院",
                en: "School of Computer Science",
            },
        },
    ] as Education[],
};
