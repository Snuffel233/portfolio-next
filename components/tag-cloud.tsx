"use client";

import { useState } from "react";
import { motion } from "motion/react";

type TagCloudProps = {
    tags: { tag: string; count: number }[];
    selectedTags: string[];
    onTagSelect: (tag: string) => void;
    onClearAll: () => void;
};

export default function TagCloud({
    tags,
    selectedTags,
    onTagSelect,
    onClearAll,
}: TagCloudProps) {
    const [isExpanded, setIsExpanded] = useState(false);

    if (tags.length === 0) return null;

    // 计算标签的相对大小
    const maxCount = Math.max(...tags.map((t) => t.count));
    const minCount = Math.min(...tags.map((t) => t.count));

    const getTagSize = (count: number) => {
        if (maxCount === minCount) return "text-sm";
        const ratio = (count - minCount) / (maxCount - minCount);
        if (ratio > 0.7) return "text-base font-medium";
        if (ratio > 0.3) return "text-sm";
        return "text-xs";
    };

    const getTagOpacity = (count: number) => {
        if (maxCount === minCount) return "opacity-100";
        const ratio = (count - minCount) / (maxCount - minCount);
        if (ratio > 0.5) return "opacity-100";
        return "opacity-80";
    };

    const displayedTags = isExpanded ? tags : tags.slice(0, 12);

    return (
        <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-[#16161d] dark:text-[#e6e6e8] flex items-center gap-2">
                    <span>🏷️</span>
                    <span>标签</span>
                </h3>
                {selectedTags.length > 0 && (
                    <button
                        onClick={onClearAll}
                        className="text-xs text-[#5e6ad2] dark:text-[#7c8aff] hover:underline"
                    >
                        清除筛选
                    </button>
                )}
            </div>

            <div className="flex flex-wrap gap-2">
                {displayedTags.map(({ tag, count }) => {
                    const isSelected = selectedTags.includes(tag);
                    return (
                        <motion.button
                            key={tag}
                            onClick={() => onTagSelect(tag)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={`px-3 py-1.5 rounded-full transition-all duration-200 ${getTagSize(count)} ${getTagOpacity(count)} ${isSelected
                                    ? "bg-[#5e6ad2] dark:bg-[#7c8aff] text-white shadow-md"
                                    : "bg-[#f6f6f7] dark:bg-[#1a1a1f] text-[#6e6e80] dark:text-[#9d9da6] hover:bg-[#e6e6e8] dark:hover:bg-[#2a2a2e] border border-[#e6e6e8] dark:border-[#2a2a2e]"
                                }`}
                        >
                            {tag}
                            <span className={`ml-1.5 text-xs ${isSelected ? "text-white/70" : "text-[#9d9da6] dark:text-[#6e6e80]"}`}>
                                {count}
                            </span>
                        </motion.button>
                    );
                })}

                {tags.length > 12 && (
                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="px-3 py-1.5 text-xs rounded-full bg-[#f6f6f7] dark:bg-[#1a1a1f] text-[#5e6ad2] dark:text-[#7c8aff] hover:bg-[#e6e6e8] dark:hover:bg-[#2a2a2e] border border-[#e6e6e8] dark:border-[#2a2a2e] transition-colors"
                    >
                        {isExpanded ? "收起" : `+${tags.length - 12} 更多`}
                    </button>
                )}
            </div>
        </div>
    );
}
