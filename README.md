# Jim Strother — Author Website

A minimalist, static, privacy-focused author website and writing logbook built with SvelteKit 3.

## Features

- **Static & Fast:** Prerendered HTML/CSS/JS deployed to GitHub Pages with zero runtime server dependencies.
- **Privacy-First:** No tracking scripts, third-party analytics, cookies, or data-harvesting contact forms.
- **Saga Roadmap:** Structured data model (`src/lib/data/works.ts`) tracking novels, novellas, and lore companions across drafting and release stages.
- **Markdown Logbook & RSS:** Blog posts authored in Markdown via `mdsvex` (`src/posts/*.md`) with automatic reading-time estimates and a prerendered `/rss.xml` feed.
- **Dark-Slate & Amber Aesthetic:** High-contrast, distraction-free reading experience designed around long-form prose.

## Tech Stack

- **Framework:** SvelteKit 3 (Svelte 5 Runes mode)
- **Language:** TypeScript (Node `#lib/*` subpath imports)
- **Content:** `mdsvex` for Markdown-to-Svelte compilation
- **Adapter:** `@sveltejs/adapter-static` for GitHub Pages

## Project Structure

```text
├── src/
│   ├── lib/
│   │   ├── components/   # Header, Footer, and shared UI components
│   │   ├── data/         # Saga metadata and book roadmap (works.ts)
│   │   └── utils/        # Markdown loader and reading-time helpers (posts.ts)
│   ├── posts/            # Markdown blog entries with YAML frontmatter
│   └── routes/           # App shell, pages, and prerendered rss.xml endpoint
├── static/               # Static assets and GitHub Pages CNAME
└── svelte.config.js      # Static adapter and mdsvex configuration
```

## Local Development

### Install dependencies

npm install

### Start the local dev server

npm run dev

### Run TypeScript and Svelte diagnostics

npm run check

### Generate the static production build

npm run build

## Publishing Content

- Adding a Blog Post: Create a new .md file in src/posts/ with title, date, summary, tags, and published: true in its frontmatter. It will automatically appear on the blog index and in /rss.xml.
- Updating Books & Progress: Edit src/lib/data/works.ts to update drafting progress, synopses, or release links.

test
