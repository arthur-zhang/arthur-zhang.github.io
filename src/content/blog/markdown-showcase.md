---
title: "Markdown 排版与样式一览"
date: 2026-12-22 10:00:00
categories:
  - 排版示例
description: "集中展示标题层级、中英文混排、代码高亮、表格、任务列表、引用、脚注与图片等常见 Markdown 格式的渲染效果。"
---

这是一篇用来预览字体与 Markdown 排版效果的占位文章[^1]。当前站点的字体组合全部为开源字体：**Victor Mono**（英文、数字与代码，MIT / OFL）+ **思源宋体 CN**（中文正文，`Source Han Serif CN`，SIL OFL 1.1）。

## 文本与行内样式

中英文混排测试：在 2026 年 12 月，我们把站点从 Hexo 迁移到了 Astro 7，构建 39 个静态页面大约只需要 `1.1s`，部署到 `https://agent-internal.ohmyzz.top/` 全程自动化。

- **加粗强调**：用于突出核心结论或关键词。
- *斜体文字*：常用于术语、书名或语气强调。
- ***粗斜体组合***：极少数需要双重强调的表达。
- ~~删除线文本~~：标记已废弃或修正的旧结论。
- `行内代码`：例如 `npm run build`、`git push origin master`。
- 超链接：前往 [Astro 官方文档](https://docs.astro.build/) 查看更多用法。
- <mark>高亮标记</mark>：用 HTML `<mark>` 标签突出关键句子。
- 快捷键：<kbd>⌘</kbd> + <kbd>K</kbd> 或 <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>P</kbd>。

### 三级标题示例

这一段展示三级标题与正文之间的呼吸感。切换右上角的浅色 / 深色主题按钮，可以同时对比两套配色与代码高亮效果。

#### 四级标题示例

四级标题适合长篇排障记录里的细分小节，不会抢占 `h2` 和 `h3` 的视觉层级。

## 列表与任务清单

### 无序与嵌套列表

- 存储与数据库
  - MySQL InnoDB 锁与死锁分析
  - Redis 协议与持久化机制
- 网络与协议
  - TCP 三次握手与 `Connection reset`
  - HTTP/2 与 Keep-Alive 超时

### 有序列表

1. 在 `src/content/blog/` 下新增 `.md` 文件。
2. 填写 `title`、`date` 和 `categories` frontmatter。
3. 提交并推送至 `master` 分支，等待 GitHub Actions 自动发布。

### 任务列表

- [x] 将域名解析迁移至 Cloudflare DNS 并绑定 GitHub Pages
- [x] 从 Hexo 升级至 Astro 7 + GitHub Actions 自动部署
- [x] 更换为开源字体 Victor Mono + 思源宋体 CN（Source Han Serif CN）
- [ ] 删除本篇示例文章，开始写第一篇新内容

## 引用块

> 好的排版应当退居内容之后，让人专注阅读本身，而不是被花哨的装饰打断。
>
> > 这是一个嵌套引用块，用来测试多级引用时的边框层次与背景对比度[^2]。

## 代码高亮

### TypeScript

```typescript
interface PostMeta {
  title: string;
  date: Date;
  categories: string[];
}

export function formatPostSummary(post: PostMeta): string {
  const day = post.date.toISOString().slice(0, 10);
  const tag = post.categories[0] ?? '未分类';
  return `[${day}] (${tag}) ${post.title}`;
}
```

### SQL

```sql
SELECT id, title, created_at
FROM articles
WHERE status = 'published'
  AND created_at >= '2026-01-01'
ORDER BY created_at DESC
LIMIT 10;
```

### Bash

```bash
# 本地预览
npm run dev

# 生产构建
npm run build
```

### YAML

```yaml
name: Deploy Astro site to GitHub Pages
on:
  push:
    branches: [master]
permissions:
  contents: read
  pages: write
  id-token: write
```

### Diff

```diff
- font-family: 'Dank Mono', 'FZSongIII-Z05', serif;
- font-mono: 'Dank Mono', 'FZSongIII-Z05', monospace;
+ font-family: 'Victor Mono', 'Source Han Serif CN', serif;
+ font-mono: 'Victor Mono', 'Source Han Serif CN', monospace;
```

## 表格

支持左对齐、居中对齐与右对齐：

| 方案 | 构建速度 | 技术栈 | 默认 JS 体积 |
| :--- | :---: | :---: | ---: |
| Hexo | 中等 | Node.js / EJS | 取决于主题 |
| Astro 7 | 极快 | TS / Vite / Content Layer | 0 KB |
| Hugo | 极快 | Go Template | 0 KB |

## 图片

![Astro 自动部署流程](/images/astro-flow.svg)

*图：从 Markdown 提交到 HTTPS 站点自动发布的完整链路。*

---

## 折叠面板

<details>
  <summary>点击展开查看补充说明</summary>

  原有的 22 篇 Hexo 文章仍然完整保留在 GitHub 仓库的 `hexo-backup` 分支中，如需找回任意一篇，只需执行：

  ```bash
  git checkout hexo-backup -- source/_posts/
  ```
</details>

[^1]: 这是第一条脚注，用来测试脚注上标、分隔线与文末回跳链接的样式。
[^2]: 这是第二条脚注；Astro 使用 Remark/Rehype 默认支持 GFM 脚注语法。
