"use client";

import { motion } from "motion/react";

type CategoryFilterProps = {
    categories: string[];
    selectedCategories: string[];
    onCategorySelect: (category: string) => void;
    onClearAll: () => void;
    multiSelect?: boolean;
};

export default function CategoryFilter({
    categories,
    selectedCategories,
    onCategorySelect,
    onClearAll,
    multiSelect = true,
}: CategoryFilterProps) {
    if (categories.length === 0) return null;

    const allSelected = selectedCategories.length === 0;

    return (
        <div className="mb-6">
            <div className="flex flex-wrap gap-2">
                {/* 全部按钮 */}
                <motion.button
                    onClick={onClearAll}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${allSelected
                            ? "bg-[#5e6ad2] dark:bg-[#7c8aff] text-white shadow-md"
                            : "bg-[#f6f6f7] dark:bg-[#1a1a1f] text-[#6e6e80] dark:text-[#9d9da6] hover:bg-[#e6e6e8] dark:hover:bg-[#2a2a2e] border border-[#e6e6e8] dark:border-[#2a2a2e]"
                        }`}
                >
                    全部
                </motion.button>

                {/* 分类按钮 */}
                {categories.map((category) => {
                    const isSelected = selectedCategories.includes(category);
                    return (
                        <motion.button
                            key={category}
                            onClick={() => onCategorySelect(category)}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isSelected
                                    ? "bg-[#5e6ad2] dark:bg-[#7c8aff] text-white shadow-md"
                                    : "bg-[#f6f6f7] dark:bg-[#1a1a1f] text-[#6e6e80] dark:text-[#9d9da6] hover:bg-[#e6e6e8] dark:hover:bg-[#2a2a2e] border border-[#e6e6e8] dark:border-[#2a2a2e]"
                                }`}
                        >
                            {category}
                        </motion.button>
                    );
                })}

                {/* 多选提示 */}
                {multiSelect && selectedCategories.length > 1 && (
                    <span className="flex items-center px-3 py-2 text-xs text-[#9d9da6] dark:text-[#6e6e80]">
                        已选 {selectedCategories.length} 项
                    </span>
                )}
            </div>
        </div>
    );
}
