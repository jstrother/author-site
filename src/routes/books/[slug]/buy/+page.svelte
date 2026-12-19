<script lang="ts">
	import { resolve } from '$app/paths';
	import { site } from '#lib/data/site.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const work = $derived(data.work);
	const buyLinks = $derived(work.buyLinks ?? []);
</script>

<svelte:head>
	<title>Buy {work.title} — {site.authorName}</title>
	<meta name="description" content="Where to buy {work.title} in digital and print." />
</svelte:head>

<section class="buy-page">
	<a class="back-link" href={resolve('/books/[slug]', { slug: work.slug })}>
		← Back to {work.title}
	</a>

	<header class="buy-head" class:has-cover={Boolean(work.coverImage)}>
		{#if work.coverImage}
			<a
				class="cover-thumb"
				href={resolve('/books/[slug]/cover', { slug: work.slug })}
				aria-label="View full-size cover art for {work.title}"
			>
				<img
					src={work.coverImage}
					alt="Cover thumbnail for {work.title}"
					width="180"
					height="270"
					decoding="async"
				/>
				<span class="thumb-caption">Full cover →</span>
			</a>
		{/if}

		<div class="buy-summary">
			<span class="meta">{work.seriesOrder} · {work.format}</span>
			<h1>{work.title}</h1>
			<p class="logline">{work.logline}</p>
		</div>
	</header>

	<div class="options">
		{#each buyLinks as link (link.url)}
			<a
				class="option-card"
				href={link.url}
				rel="external noopener noreferrer"
				target="_blank"
			>
				<div>
					<span class="format">{link.format}</span>
					<h2>{link.label}</h2>
					{#if link.note}
						<p class="note">{link.note}</p>
					{/if}
				</div>
				<span class="arrow" aria-hidden="true">→</span>
			</a>
		{/each}
	</div>
</section>

<style>
	.buy-page {
		max-width: 60ch;
		margin: 0 auto;
		padding: 1rem 0 3rem;
	}
	.back-link {
		display: inline-block;
		color: var(--accent, #f59e0b);
		text-decoration: none;
		font-size: 0.9rem;
		margin-bottom: 1.5rem;
	}
	.back-link:hover {
		text-decoration: underline;
	}
	.buy-head {
		padding-bottom: 1.5rem;
		border-bottom: 1px solid var(--border, #262b36);
		margin-bottom: 2rem;
	}
	.buy-head.has-cover {
		display: grid;
		grid-template-columns: minmax(96px, 120px) 1fr;
		gap: 1.25rem;
		align-items: start;
	}
	.cover-thumb {
		display: block;
		border: 1px solid var(--border, #262b36);
		border-radius: 8px;
		overflow: hidden;
		background: var(--surface, #161920);
		text-decoration: none;
		transition: border-color 0.15s ease;
	}
	.cover-thumb:hover {
		border-color: var(--accent, #f59e0b);
	}
	.cover-thumb img {
		display: block;
		width: 100%;
		aspect-ratio: 2 / 3;
		height: auto;
		object-fit: cover;
	}
	.thumb-caption {
		display: block;
		padding: 0.4rem 0.5rem;
		font-size: 0.72rem;
		color: var(--accent, #f59e0b);
		text-align: center;
		border-top: 1px solid var(--border, #262b36);
	}
	.meta {
		font-size: 0.85rem;
		color: var(--text-muted, #9ca3af);
	}
	h1 {
		margin: 0.4rem 0 0.75rem;
		line-height: 1.2;
	}
	.logline {
		color: var(--text-muted, #9ca3af);
		line-height: 1.6;
		margin: 0;
	}
	.options {
		display: grid;
		gap: 1rem;
	}
	.option-card {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 1.25rem 1.5rem;
		border: 1px solid var(--border, #262b36);
		border-radius: 8px;
		background: var(--surface, #161920);
		text-decoration: none;
		color: inherit;
		transition: border-color 0.15s ease;
	}
	.option-card:hover {
		border-color: var(--accent, #f59e0b);
	}
	.format {
		font-size: 0.75rem;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--accent, #f59e0b);
	}
	.option-card h2 {
		margin: 0.2rem 0 0;
		font-size: 1.1rem;
	}
	.note {
		margin: 0.35rem 0 0;
		font-size: 0.85rem;
		color: var(--text-muted, #9ca3af);
	}
	.arrow {
		font-size: 1.25rem;
		color: var(--accent, #f59e0b);
	}

	@media (max-width: 640px) {
		.buy-head.has-cover {
			grid-template-columns: 1fr;
		}
		.cover-thumb {
			max-width: 120px;
		}
	}
</style>