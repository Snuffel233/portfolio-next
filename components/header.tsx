"use client";

import { usePathname, useRouter } from '@/i18n/routing';
import { useEffect, useState } from "react";
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { ThemeToggle } from './theme-toggle';
import { siteConfig } from '@/config';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations('nav');
  const isHomePage = pathname === "/";

  // 从配置中动态生成导航项
  const navItems = siteConfig.sections
    .filter((section) => section.show && section.id !== 'banner') // Banner 不显示在导航栏中
    .map((section) => ({
      name: t(section.id),
      href: section.id === 'resources' ? '/resources' : `/#${section.id}`,
      isRoute: section.id === 'resources',
    }));

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, isRoute: boolean) => {
    // 如果是路由跳转，直接让 Link 组件处理
    if (isRoute) {
      setIsMobileMenuOpen(false);
      return;
    }

    // 锚点跳转逻辑
    if (isHomePage && href.startsWith("/#")) {
      e.preventDefault();
      const id = href.substring(2);
      const element = document.getElementById(id);
      if (element) {
        const offset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
        setIsMobileMenuOpen(false);
      }
    }
  };

  const switchLocale = () => {
    const newLocale = locale === 'en' ? 'zh' : 'en';
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
          ? "backdrop-blur-md bg-white/80 dark:bg-[#0a0a0b]/80 shadow-sm dark:shadow-[#16161d]/50"
          : "bg-white/50 dark:bg-[#0a0a0b]/50 backdrop-blur-sm"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link
            href="/"
            className="text-xl font-bold text-[#16161d] dark:text-[#e6e6e8] hover:text-[#5e6ad2] dark:hover:text-[#7c8aff] transition-colors font-serif"
          >
            Portfolio
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href, item.isRoute)}
                className="px-4 py-2 text-sm font-medium text-[#6e6e80] dark:text-[#9d9da6] hover:text-[#5e6ad2] dark:hover:text-[#7c8aff] hover:bg-[#5e6ad2]/5 dark:hover:bg-[#7c8aff]/10 rounded-lg transition-all duration-200"
              >
                {item.name}
              </Link>
            ))}

            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Language Switcher */}
            <button
              onClick={switchLocale}
              className="ml-2 px-3 py-2 text-sm font-medium text-[#6e6e80] dark:text-[#9d9da6] hover:text-[#5e6ad2] dark:hover:text-[#7c8aff] hover:bg-[#5e6ad2]/5 dark:hover:bg-[#7c8aff]/10 rounded-lg transition-all duration-200 flex items-center gap-1.5"
              aria-label="Switch language"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
              </svg>
              <span>{locale === 'en' ? '中文' : 'EN'}</span>
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-[#6e6e80] dark:text-[#9d9da6] hover:text-[#5e6ad2] dark:hover:text-[#7c8aff] hover:bg-[#5e6ad2]/5 dark:hover:bg-[#7c8aff]/10 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-[#e6e6e8] dark:border-[#2a2a2e]">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href, item.isRoute)}
                  className="px-4 py-2 text-sm font-medium text-[#6e6e80] dark:text-[#9d9da6] hover:text-[#5e6ad2] dark:hover:text-[#7c8aff] hover:bg-[#5e6ad2]/5 dark:hover:bg-[#7c8aff]/10 rounded-lg transition-all duration-200"
                >
                  {item.name}
                </Link>
              ))}

              {/* Mobile Theme Toggle */}
              <div className="px-4 py-2 flex items-center gap-2">
                <span className="text-sm font-medium text-[#6e6e80] dark:text-[#9d9da6]">
                  {locale === 'en' ? 'Theme' : '主题'}
                </span>
                <ThemeToggle />
              </div>

              {/* Mobile Language Switcher */}
              <button
                onClick={switchLocale}
                className="px-4 py-2 text-sm font-medium text-[#6e6e80] dark:text-[#9d9da6] hover:text-[#5e6ad2] dark:hover:text-[#7c8aff] hover:bg-[#5e6ad2]/5 dark:hover:bg-[#7c8aff]/10 rounded-lg transition-all duration-200 flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                </svg>
                <span>{locale === 'en' ? '切换到中文' : 'Switch to English'}</span>
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
