<script lang="ts">
	import { resolve } from '$app/paths';
	import { site } from '#lib/data/site.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const work = $derived(data.work);
</script>

<svelte:head>
	<title>{work.title} Cover Art — {site.authorName}</title>
	<meta name="description" content="Full-size cover art for {work.title}." />
</svelte:head>

<section class="cover-page">
	<a class="back-link" href={resolve('/books/[slug]', { slug: work.slug })}>
		← Back to {work.title}
	</a>

	<header class="cover-head">
		<span class="meta">{work.seriesOrder} · {work.format}</span>
		<h1>{work.title}</h1>
	</header>

	{#if work.coverImage}
		<figure class="full-cover">
			<img src={work.coverImage} alt="Full-size cover art for {work.title}" decoding="async" />
		</figure>
	{:else}
		<p class="missing-cover">Cover art hasn&apos;t been revealed for this work yet.</p>
	{/if}
</section>

<style>
	.cover-page {
		max-width: 56rem;
		margin: 0 auto;
		padding: 1rem 0 3rem;
	}
	.back-link {
		display: inline-block;
		color: var(--color-accent);
		text-decoration: none;
		font-size: 0.9rem;
		margin-bottom: 1.5rem;
	}
	.back-link:hover,
	.back-link:focus-visible {
		color: var(--color-accent-hover);
		text-decoration: underline;
	}
	.cover-head {
		margin-bottom: 1.5rem;
	}
	.meta {
		font-size: 0.85rem;
		color: var(--color-text-muted);
	}
	h1 {
		margin: 0.35rem 0 0;
		line-height: 1.2;
	}
	.full-cover {
		margin: 0;
		padding: 1rem;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		background: var(--color-surface);
		text-align: center;
	}
	.full-cover img {
		display: inline-block;
		max-width: 100%;
		max-height: 85vh;
		width: auto;
		height: auto;
		border-radius: var(--radius-sm);
	}
	.missing-cover {
		margin: 0;
		padding: 2rem 1.5rem;
		border: 1px dashed var(--color-border);
		border-radius: var(--radius-md);
		background: var(--color-surface);
		color: var(--color-text-muted);
		text-align: center;
	}
</style>