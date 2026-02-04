# Portfolio Next

[English](./README.md) | [中文](./README_zh.md)

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-15.1-black)
![React](https://img.shields.io/badge/React-19.1-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)

Portfolio Next 是一个基于最新 Web 技术构建的现代化、高性能个人作品集和博客模板。专为研究人员、开发者和创作者设计，以优雅的方式展示您的工作、出版物和思想。

## ✨ 特性

*   **⚡ 前沿技术栈**: 基于 Next.js 15 (Turbopack), React 19, 和 Tailwind CSS v4 构建。
*   **🎨 响应式与美观**: 使用 Framer Motion 和 GSAP 实现的完全响应式设计和现代化动画。
*   **🌍 国际化 (i18n)**: 原生支持多语言（开箱即支持中英文）。
*   **📝 强大的博客系统**:
    *   支持 Markdown/MDX。
    *   语法高亮 (highlight.js)。
    *   数学公式支持 (KaTeX)。
    *   阅读时间估计。
    *   **💬 评论系统**: 集成 GitHub 驱动的 Utterances 评论系统。
*   **⚙️ 零代码配置**: 通过集中的配置文件管理所有站点内容、板块和个性化样式。
*   **📊 学术专注**: 专门的出版物、奖项和研究板块，集成 ORCID 和 Google Scholar。
*   **🛠️ 开发者友好**: TypeScript 严格模式，绝对路径导入，模块化组件架构。
*   **🔄 轻松迁移**: 内置工具帮助您迁移现有的 Markdown 内容。

## 🛠️ 技术栈

*   **框架**: [Next.js 15](https://nextjs.org/) (App Router)
*   **语言**: [TypeScript](https://www.typescriptlang.org/)
*   **样式**: [Tailwind CSS v4](https://tailwindcss.com/)
*   **UI 组件**: [Radix UI](https://www.radix-ui.com/) & Shadcn Concepts
*   **动画**: [Framer Motion](https://www.framer.com/motion/) & [GSAP](https://greensock.com/gsap/)
*   **评论**: [Utterances](https://utteranc.es/)
*   **包管理**: [pnpm](https://pnpm.io/)

## 🚀 快速开始

### 前置要求

*   Node.js 18.17 或更高版本
*   pnpm (推荐) 或 npm/yarn

### 安装

1.  **克隆仓库**

    ```bash
    git clone https://github.com/Snuffel233/portfolio-next.git
    cd portfolio-next
    ```

2.  **安装依赖**

    ```bash
    pnpm install
    # 或
    npm install
    ```

3.  **运行开发服务器**

    ```bash
    pnpm dev
    # 或
    npm run dev
    ```

    打开 [http://localhost:3000](http://localhost:3000) 在浏览器中查看结果。

## 📂 项目结构

```bash
portfolio-next/
├── app/                 # Next.js App Router 页面和布局
├── components/          # 可复用 UI 组件
├── config/              # 集中式站点配置
├── lib/                 # 工具函数和共享逻辑
├── messages/            # i18n 翻译文件
├── public/              # 静态资源 (图片, 字体)
├── scripts/             # 辅助脚本 (迁移等)
└── styles/              # 全局样式
```

## ⚙️ 配置说明

项目配置集中在 `config/` 目录下，修改这些文件即可更新网站内容：

*   **`config/site.config.ts`**: 主配置文件，聚合所有配置。
*   **`config/personal.ts`**: 个人信息（姓名、简介、社交链接）。
*   **`config/settings.ts`**: 网站设置（SEO、导航、板块排序）。
    *   **Comments**: 在此处配置您的 Utterances 仓库。
*   **`config/*.ts`**: 其他专门的配置（项目、教育、奖项等）。

## 📝 内容管理

### 1. 迁移内容

内置迁移脚本可帮助您导入现有 Markdown 文件，自动格式化 Frontmatter 并处理资源引用。

**用法:**

```bash
pnpm run migrate <文件或文件夹路径>
```

**特性:**
*   **交互式提示**: 确认标题、Slug、分类、标签和摘要。
*   **资源管理**: 自动移动图片到 `public/assets/images/<slug>` 并更新 Markdown 中的路径。
*   **自动拼音 Slug**: 将中文标题转换为拼音 Slug。

### 2. 格式指南 (Formatting)

博客文章位于 `_posts` 目录下，使用 Markdown/MDX 格式编写。请查看 `_posts/test-formatting.md` 文件获取完整的格式示例。

**Frontmatter 示例:**

```yaml
---
title: "文章标题"
excerpt: "文章摘要，将显示在列表页和 SEO 描述中"
category: "分类名称"
tags: ["标签1", "标签2"]
date: "2026-02-04T12:00:00.000Z" # ISO 8601 格式时间
author:
  name: 作者名
  picture: "/avatar.jpg" # 头像路径，位于 public 目录下
ogImage:
  url: "/assets/cover.jpg" # Open Graph 图片，用于社交分享
outdated: "auto"  # 可选值：always / auto / never
---
```

## 🗺️ 路线图 (Roadmap)

- [x] 初始版本发布 (v1.0)
- [x] 国际化 (i18n) 支持
- [x] 深色模式
- [x] 博客系统 (Markdown/MDX)
- [x] 评论系统 (Utterances)
- [ ] 搜索功能 (文章)
- [ ] 邮件订阅 (Newsletter)
- [ ] RSS 订阅源生成
- [ ] 站点地图 (Sitemap) 生成
- [ ] SEO 优化增强

## 🤝 贡献

欢迎贡献代码！请随时提交 Pull Request。

1.  Fork 本仓库
2.  创建特性分支 (`git checkout -b feature/AmazingFeature`)
3.  提交更改 (`git commit -m 'Add some AmazingFeature'`)
4.  推送到分支 (`git push origin feature/AmazingFeature`)
5.  提交 Pull Request

## 📄 许可证

本项目基于 MIT 许可证开源 - 详见 LICENSE 文件。

## 👤 作者

**Alkaid (Yi Yuan)**

*   GitHub: [@Snuffel233](https://github.com/Snuffel233)
*   Email: AlkaidMegrez@outlook.com

---

Built with ❤️ using [Next.js](https://nextjs.org)
