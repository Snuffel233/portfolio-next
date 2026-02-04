# Portfolio Next

[English](./README.md) | [中文](./README_zh.md)

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-15.1-black)
![React](https://img.shields.io/badge/React-19.1-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)

A modern, high-performance personal portfolio and blog template built with the latest web technologies. Designed for researchers, developers, and creators to showcase their work, publications, and thoughts with style and ease.

## ✨ Features

*   **⚡ Cutting-Edge Tech Stack**: Built with Next.js 15 (Turbopack), React 19, and Tailwind CSS v4.
*   **🎨 Responsive & Beautiful**: Fully responsive design with modern animations using Framer Motion and GSAP.
*   **🌍 Internationalization (i18n)**: Native support for multiple languages (English & Chinese out of the box).
*   **📝 Powerful Blog System**:
    *   Markdown/MDX support.
    *   Syntax highlighting (highlight.js).
    *   Mathematical formula support (KaTeX).
    *   Reading time estimation.
    *   **💬 Comments System**: Integrated Utterances for GitHub-based comments.
*   **⚙️ Zero-Code Configuration**: Manage all site content, sections, and personal styling via centralized config files.
*   **📊 Academic Focus**: Specialized sections for Publications, Awards, and Research, with ORCID and Google Scholar integration.
*   **🛠️ Developer Friendly**: TypeScript strict mode, absolute imports, and modular component architecture.
*   **🔄 Easy Migration**: Built-in tools to migrate your existing Markdown content.

## 🛠️ Tech Stack

*   **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
*   **Language**: [TypeScript](https://www.typescriptlang.org/)
*   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
*   **UI Components**: [Radix UI](https://www.radix-ui.com/) & Shadcn Concepts
*   **Animations**: [Framer Motion](https://www.framer.com/motion/) & [GSAP](https://greensock.com/gsap/)
*   **Comments**: [Utterances](https://utteranc.es/)
*   **Package Manager**: [pnpm](https://pnpm.io/)

## 🚀 Getting Started

### Prerequisites

*   Node.js 18.17 or later
*   pnpm (recommended) or npm/yarn

### Installation

1.  **Clone the repository**

    ```bash
    git clone https://github.com/Snuffel233/portfolio-next.git
    cd portfolio-next
    ```

2.  **Install dependencies**

    ```bash
    pnpm install
    # or
    npm install
    ```

3.  **Run the development server**

    ```bash
    pnpm dev
    # or
    npm run dev
    ```

    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📂 Project Structure

```bash
portfolio-next/
├── app/                 # Next.js App Router pages and layouts
├── components/          # Reusable UI components
├── config/              # Centralized site configuration
├── lib/                 # Utility functions and shared logic
├── messages/            # i18n translation files
├── public/              # Static assets (images, fonts)
├── scripts/             # Helper scripts (migration, etc.)
└── styles/              # Global styles
```

## ⚙️ Configuration

The project is designed to be easily customized without touching the core code. All configuration lives in the `config/` directory:

*   **`config/site.config.ts`**: Main entry point combining all configs.
*   **`config/personal.ts`**: Personal details (Name, Bio, Social links, Avatar).
*   **`config/settings.ts`**: Site-wide settings (SEO, Navbar, Section ordering).
    *   **Comments**: Configure your Utterances repo here.
*   **`config/*.ts`**: Other specific configs for Projects, Education, Awards, etc.

Simply edit these files to update your site's content.

## 📝 Content Management

### 1. Migrating Content

This project includes a migration script to help you import existing markdown files, automatically formatting frontmatter and handling assets.

**Usage:**

```bash
pnpm run migrate <path-to-file-or-folder>
```

**Features:**
*   **Interactive Prompts**: Confirms title, slug, category, tags, and excerpt.
*   **Asset Management**: Automatically moves images to `public/assets/images/<slug>` and updates paths in the markdown.
*   **Auto-Pinyin Slug**: Converts Chinese titles to pinyin slugs.

### 2. Formatting Guide (Posts)

Posts are located in the `_posts` directory. Please refer to `_posts/test-formatting.md` for a complete example of supported syntax.

**Frontmatter Example:**

```yaml
---
title: "Article Title"
excerpt: "Article summary used for SEO and list view"
category: "Technology"
tags: ["Next.js", "React"]
date: "2026-02-04T12:00:00.000Z"
author:
  name: Your Name
  picture: "/avatar.jpg"
ogImage:
  url: "/assets/cover.jpg"
outdated: "auto" # optional: always / auto / never
---
```

## 🗺️ Roadmap

- [x] Initial Release (v1.0)
- [x] Internationalization (i18n) Support
- [x] Dark Mode
- [x] Blog System (Markdown/MDX)
- [x] Comments System (Utterances)
- [ ] Search Functionality (Posts)
- [ ] Newsletter Subscription
- [ ] RSS Feed Generation
- [ ] Sitemap Generator
- [ ] SEO Optimization Enhancements

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👤 Author

**Alkaid (Yi Yuan)**

*   GitHub: [@Snuffel233](https://github.com/Snuffel233)
*   Email: AlkaidMegrez@outlook.com

---

Built with ❤️ using [Next.js](https://nextjs.org)
