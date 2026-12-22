import type { Component } from 'svelte';

export interface PostFrontmatter {
	title: string;
	date: string;
	summary: string;
	tags?: string[];
	published?: boolean;
}

export interface PostSummary extends PostFrontmatter {
	slug: string;
	readingTimeMinutes: number;
}

export interface PostDetail extends PostSummary {
	component: Component;
}

export interface PostFeedItem extends PostSummary {
	markdown: string;
}

interface MdsvexModule {
	default: Component;
	metadata: PostFrontmatter;
}

function stripFrontmatter(rawMarkdown: string): string {
	return rawMarkdown.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '').trim();
}

function estimateReadingTime(rawMarkdown: string): number {
	const withoutFrontmatter = stripFrontmatter(rawMarkdown);
	const words = withoutFrontmatter.trim().split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.ceil(words / 225));
}

function slugFromPath(filepath: string): string {
	return filepath.split('/').pop()?.replace(/\.md$/, '') ?? '';
}

export function getAllPosts(): PostSummary[] {
	const modules = import.meta.glob<MdsvexModule>('/src/posts/*.md', { eager: true });
	const rawFiles = import.meta.glob<string>('/src/posts/*.md', {
		eager: true,
		query: '?raw',
		import: 'default'
	});

	const posts: PostSummary[] = [];

	for (const [path, mod] of Object.entries(modules)) {
		const meta = mod.metadata;
		if (meta?.published === false) continue;

		const slug = slugFromPath(path);
		const raw = rawFiles[path] ?? '';

		posts.push({
			slug,
			title: meta.title,
			date: meta.date,
			summary: meta.summary,
			tags: meta.tags ?? [],
			published: meta.published ?? true,
			readingTimeMinutes: estimateReadingTime(raw)
		});
	}

	return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getAllPostsForFeed(): PostFeedItem[] {
	const modules = import.meta.glob<MdsvexModule>('/src/posts/*.md', { eager: true });
	const rawFiles = import.meta.glob<string>('/src/posts/*.md', {
		eager: true,
		query: '?raw',
		import: 'default'
	});

	const posts: PostFeedItem[] = [];

	for (const [path, mod] of Object.entries(modules)) {
		const meta = mod.metadata;
		if (meta?.published === false) continue;

		const slug = slugFromPath(path);
		const raw = rawFiles[path] ?? '';

		posts.push({
			slug,
			title: meta.title,
			date: meta.date,
			summary: meta.summary,
			tags: meta.tags ?? [],
			published: meta.published ?? true,
			readingTimeMinutes: estimateReadingTime(raw),
			markdown: stripFrontmatter(raw)
		});
	}

	return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostBySlug(slug: string): PostDetail | null {
	const modules = import.meta.glob<MdsvexModule>('/src/posts/*.md', { eager: true });
	const rawFiles = import.meta.glob<string>('/src/posts/*.md', {
		eager: true,
		query: '?raw',
		import: 'default'
	});

	const matchPath = Object.keys(modules).find((path) => slugFromPath(path) === slug);
	if (!matchPath) return null;

	const mod = modules[matchPath];
	if (mod.metadata?.published === false) return null;

	return {
		slug,
		title: mod.metadata.title,
		date: mod.metadata.date,
		summary: mod.metadata.summary,
		tags: mod.metadata.tags ?? [],
		published: mod.metadata.published ?? true,
		readingTimeMinutes: estimateReadingTime(rawFiles[matchPath] ?? ''),
		component: mod.default
	};
}

export function tagToSlug(tag: string): string {
	return tag
		.trim()
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');
}

export function getAllTags(): { label: string; slug: string; count: number }[] {
	const counts = new Map<string, { label: string; slug: string; count: number }>();

	for (const post of getAllPosts()) {
		for (const tag of post.tags ?? []) {
			const slug = tagToSlug(tag);
			if (!slug) continue;
			const existing = counts.get(slug);
			if (existing) {
				existing.count += 1;
			} else {
				counts.set(slug, { label: tag, slug, count: 1 });
			}
		}
	}

	return [...counts.values()].sort((a, b) => a.label.localeCompare(b.label));
}

export type Post = ReturnType<typeof getAllPosts>[number];

export function getPostsByTagSlug(slug: string): Post[] {
	return getAllPosts().filter((post) =>
		(post.tags ?? []).some((tag) => tagToSlug(tag) === slug)
	);
}