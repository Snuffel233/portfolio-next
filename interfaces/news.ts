export type NewsItem = {
  id: string;
  date: string; // 格式: "2024-01" 或 "2024-01-15"
  type: "project" | "award" | "publication" | "post" | "custom";
  title?: string | { zh: string; en: string }; // 自定义标题（可选）
  description?: string | { zh: string; en: string }; // 自定义描述（可选）
  refId?: string; // 引用的内容 ID（项目/奖项/论文/博客）
  icon?: string; // 自定义图标 emoji
  link?: string; // 可选的外部链接
};
