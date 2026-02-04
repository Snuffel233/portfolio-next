"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/components/theme-provider";

type UtterancesProps = {
    repo: string;
    issueTerm: "pathname" | "url" | "title" | "og:title";
    label?: string;
};

export default function Utterances({
    repo,
    issueTerm = "pathname",
    label,
}: UtterancesProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const { theme } = useTheme();

    useEffect(() => {
        if (!containerRef.current) return;

        // 清除现有的 utterances iframe
        const existingScript = containerRef.current.querySelector("script.utterances");
        const existingIframe = containerRef.current.querySelector("iframe.utterances-frame");

        if (existingScript) existingScript.remove();
        if (existingIframe) existingIframe.remove();

        // 确定主题
        const utterancesTheme = theme === "dark" ? "github-dark" : "github-light";

        // 创建脚本
        const script = document.createElement("script");
        script.src = "https://utteranc.es/client.js";
        script.async = true;
        script.crossOrigin = "anonymous";
        script.className = "utterances";
        script.setAttribute("repo", repo);
        script.setAttribute("issue-term", issueTerm);
        script.setAttribute("theme", utterancesTheme);
        if (label) {
            script.setAttribute("label", label);
        }

        containerRef.current.appendChild(script);

        return () => {
            if (containerRef.current) {
                const script = containerRef.current.querySelector("script.utterances");
                const iframe = containerRef.current.querySelector("iframe.utterances-frame");
                if (script) script.remove();
                if (iframe) iframe.remove();
            }
        };
    }, [repo, issueTerm, label, theme]);

    // 主题变化时更新 iframe 主题
    useEffect(() => {
        const iframe = containerRef.current?.querySelector<HTMLIFrameElement>(
            "iframe.utterances-frame"
        );
        if (!iframe) return;

        const utterancesTheme = theme === "dark" ? "github-dark" : "github-light";
        const message = {
            type: "set-theme",
            theme: utterancesTheme,
        };

        iframe.contentWindow?.postMessage(message, "https://utteranc.es");
    }, [theme]);

    return (
        <div className="mt-12 pt-8 border-t border-[#e6e6e8] dark:border-[#2a2a2e]">
            <h3 className="text-lg font-semibold text-[#16161d] dark:text-[#e6e6e8] mb-6 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                评论
            </h3>
            <div ref={containerRef} className="utterances-container" />
        </div>
    );
}
