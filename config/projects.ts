/**
 * 项目经历配置
 */

import { Project } from "@/interfaces/project";

export const projectsConfig = {
    enabled: true,
    defaultExpanded: null,
    showPeriod: true,
    showRole: true,
    showDescription: true,
    showResponsibilities: true,
    data: [
        {
            id: "test-project-1",
            name: {
                zh: "测试项目 1",
                en: "Test Project 1",
            },
            description: {
                zh: "这是一个测试项目的描述。",
                en: "This is a description of the test project.",
            },
            image: "/projects/1.png", // 暂无图片
            period: "2025.12 - 2026.02",
            role: {
                zh: "全栈开发",
                en: "Full-Stack Developer",
            },
            responsibilities: {
                zh: [
                    "负责前端界面开发，使用 React 和 TypeScript。",
                    "后端 API 设计与实现。",
                ],
                en: [
                    "Responsible for frontend development using React and TypeScript.",
                    "Backend API design and implementation.",
                ],
            },
            achievements: {
                zh: [
                    "成功按时交付项目。",
                    "显著提高了系统性能。",
                ],
                en: [
                    "Successfully delivered the project on time.",
                    "Significantly improved system performance.",
                ],
            },
            techStack: ["Next.js", "React", "TypeScript", "Node.js"],
            content: "",
            links: {
                github: "https://github.com/testuser/test-project",
                demo: "https://demo.example.com",
            },
        },
        {
            id: "test-project-2",
            name: {
                zh: "测试项目 2",
                en: "Test Project 2",
            },
            description: {
                zh: "另一个测试项目。",
                en: "Another test project.",
            },
            image: "", // 暂无图片
            period: "2025.01 - 2025.06",
            role: {
                zh: "算法工程师",
                en: "Algorithm Engineer",
            },
            responsibilities: {
                zh: [
                    "模型训练与优化。",
                ],
                en: [
                    "Model training and optimization.",
                ],
            },
            achievements: {
                zh: [
                    "提升了模型准确率。",
                ],
                en: [
                    "Improved model accuracy.",
                ],
            },
            techStack: ["Python", "PyTorch", "TensorFlow"],
            content: "",
            links: {},
        },
    ] satisfies Project[],
};
