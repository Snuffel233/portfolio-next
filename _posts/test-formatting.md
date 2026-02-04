---
title: "Markdown 格式测试文章"
excerpt: "这是一篇用于测试 Markdown 格式和样式渲染的测试文章。"
category: "Test"
tags: ["Test", "Markdown", "Formatting"]
date: "2026-02-04T12:00:00.000Z"
author:
  name: Alkaid
  picture: "/avatar.jpg"
ogImage:
  url: "/assets/test.jpg"
---

# 一级标题

## 二级标题

### 三级标题

#### 四级标题

这是一段普通文本。**粗体文本**，*斜体文本*，***粗斜体文本***，~~删除线文本~~。

## 列表

### 无序列表

- 项目 1
- 项目 2
  - 子项目 2.1
  - 子项目 2.2
- 项目 3

### 有序列表

1. 第一项
2. 第二项
3. 第三项

## 代码块

行内代码：`console.log('Hello World')`

```typescript
// Typescript 代码块
interface User {
  id: number;
  name: string;
}

const user: User = {
  id: 1,
  name: "Alkaid",
};
```

```python
# Python 代码块
def hello():
    print("Hello World")
```

## 引用

>这是一段引用文本。
>
>这是引用的第二段。

## 表格

| 标题 1 | 标题 2 | 标题 3 |
| :--- | :---: | ---: |
| 左对齐 | 居中 | 右对齐 |
| 内容 A | 内容 B | 内容 C |

## 数学公式 (KaTeX)

行内公式：$E = mc^2$

块级公式：

$$
\int_{-\infty}^{\infty} e^{-x^2} dx = \sqrt{\pi}
$$

## 链接与图片

[这是一个链接](https://example.com)

![图片说明](/avatar.jpg)

## 任务列表

- [x] 已完成任务
- [ ] 未完成任务
