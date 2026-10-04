# Victor's Blog & Idea Notebook

A fast, minimalist personal website to document ideas, thoughts, and technical articles in chronological order. Built with **Astro 5**, **Tailwind CSS**, and pure **Markdown**.

---

## 🚀 Quick Start

### 1. Run Locally
```bash
# Navigate to the project directory
cd C:\Users\huach\.gemini\antigravity\scratch\personal-blog

# Start development server
npm run dev
```
Open your browser at `http://localhost:4321` to see your site live with instant hot-reload.

### 2. Build for Production
```bash
npm run build
```
The compiled, zero-JavaScript static site will be generated in the `dist/` directory.

---

## ✍️ How to Write New Content

All posts live inside the `src/content/posts/` folder as plain `.md` files.

### To Write a Quick Idea
Create a new file, e.g. `src/content/posts/my-new-idea.md`:

```markdown
---
title: "My New Idea Title"
description: "A quick one-sentence summary of this thought."
pubDate: 2026-09-06
type: "idea"
tags: ["ideas", "brainstorm"]
draft: false
---

Write your thoughts directly here in Markdown! Bullet points, quotes, and short reflections work best.
```

### To Write a Long-Form Blog Article
Create a new file, e.g. `src/content/posts/deep-dive-system-design.md`:

```markdown
---
title: "A Deep Dive into System Architecture"
description: "Comprehensive guide to building resilient distributed services."
pubDate: 2026-09-06
type: "blog"
tags: ["architecture", "engineering", "systems"]
draft: false
---

# Introduction

Your long-form essay content goes here...
```

### Frontmatter Fields:
| Field | Type | Description |
| :--- | :--- | :--- |
| `title` | `string` | The headline of the post |
| `description` | `string` | Short preview text shown on the timeline feed |
| `pubDate` | `YYYY-MM-DD` | Date used to sort entries chronologically (newest first) |
| `type` | `"blog" \| "idea"` | Displays the `📝 Article` or `💡 Idea` badge and powers the timeline filter |
| `tags` | `string[]` | Array of tags, e.g. `["ai", "writing"]` |
| `draft` | `boolean` | Set to `true` to keep hidden in production builds |

---

## 📁 Project Structure

```
personal-blog/
├── src/
│   ├── content/
│   │   └── posts/           # 👈 Put all your Markdown notes and articles here
│   ├── components/
│   │   ├── Header.astro     # Site header & branding
│   │   ├── Footer.astro     # Footer links and copyright
│   │   ├── PostCard.astro   # Chronological card with badges
│   │   └── ThemeToggle.astro# Dark / Light theme switcher
│   ├── layouts/
│   │   ├── BaseLayout.astro # Base HTML, SEO tags, dark mode script
│   │   └── PostLayout.astro # Article reader layout with typography
│   ├── pages/
│   │   ├── index.astro      # Home timeline with "All / Articles / Ideas" filter
│   │   ├── about.astro      # About page with bio and contact links
│   │   ├── posts/[...slug].astro # Markdown post renderer
│   │   ├── tags/[tag].astro # Tag archive pages
│   │   └── rss.xml.js       # Auto-generated RSS feed
│   └── styles/
│       └── global.css       # Theme styling & scrollbars
├── astro.config.mjs         # Astro configuration
└── tailwind.config.mjs      # Tailwind CSS & typography config
```

---

## 🌐 Free Deployment Options

### Option A: Cloudflare Pages (Recommended - Fastest)
1. Push this folder to a GitHub repository.
2. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create application** → **Pages**.
3. Connect your GitHub repository.
4. Set:
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
5. Click **Save and Deploy**. Your site is now globally distributed on Cloudflare's edge network for free!

### Option B: Vercel
1. Push to GitHub.
2. Import project into [Vercel](https://vercel.com).
3. Vercel automatically detects Astro and deploys with one click.
