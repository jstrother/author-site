<script lang="ts">
	import { resolve } from '$app/paths';
	import { site } from '#lib/data/site.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const work = $derived(data.work);
	const canBuy = $derived(Boolean(work.readyForSale && work.buyLinks && work.buyLinks.length > 0));
</script>

<svelte:head>
	<title>{work.title} — {site.authorName}</title>
	<meta name="description" content={work.logline} />
</svelte:head>

<article class="book-detail">
	<a class="back-link" href={resolve('/books')}>← Back to Books &amp; Saga Roadmap</a>

	<header class="book-head" class:has-cover={Boolean(work.coverImage)}>
		{#if work.coverImage}
			<a
				class="cover-thumb"
				href={resolve('/books/[slug]/cover', { slug: work.slug })}
				aria-label="View full-size cover art for {work.title}"
			>
				<img
					src={work.coverImage}
					alt="Cover thumbnail for {work.title}"
					width="240"
					height="360"
					decoding="async"
				/>
				<span class="thumb-caption">View full cover →</span>
			</a>
		{/if}

		<div class="book-summary">
			<div class="meta-row">
				<span class="order">{work.seriesOrder} · {work.format}</span>
				<span class="status status-{work.status.toLowerCase()}">{work.status}</span>
			</div>
			<h1>{work.title}</h1>
			<p class="logline">{work.logline}</p>

			{#if canBuy}
				<div class="buy-action">
					<a class="btn primary" href={resolve('/books/[slug]/buy', { slug: work.slug })}>
						Buy Now →
					</a>
				</div>
			{/if}
		</div>
	</header>

	<section class="synopsis">
		<h2>About the Book</h2>
		<p>{work.synopsis}</p>
	</section>

	{#if typeof work.progress === 'number'}
		<section class="progress-panel">
			<div class="progress-labels">
				<span>{work.releaseNote}</span>
				<span>{work.progress}%</span>
			</div>
			<div class="progress-track">
				<div class="progress-fill" style="width: {work.progress}%"></div>
			</div>
		</section>
	{:else if work.releaseNote}
		<p class="release-note">{work.releaseNote}</p>
	{/if}
</article>

<style>
	.book-detail {
		max-width: 65ch;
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
	.book-head {
		padding-bottom: 2rem;
		border-bottom: 1px solid var(--border, #262b36);
		margin-bottom: 2rem;
	}
	.book-head.has-cover {
		display: grid;
		grid-template-columns: minmax(110px, 140px) 1fr;
		gap: 1.5rem;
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
		padding: 0.45rem 0.6rem;
		font-size: 0.75rem;
		color: var(--accent, #f59e0b);
		text-align: center;
		border-top: 1px solid var(--border, #262b36);
	}
	.meta-row {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		margin-bottom: 0.75rem;
	}
	.order {
		font-size: 0.85rem;
		color: var(--text-muted, #9ca3af);
	}
	.status {
		font-size: 0.75rem;
		font-weight: 600;
		padding: 0.2rem 0.6rem;
		border-radius: 999px;
		background: #262b36;
		color: var(--text, #f3f4f6);
	}
	.status-drafting,
	.status-published {
		background: rgba(245, 158, 11, 0.15);
		color: var(--accent, #f59e0b);
	}
	h1 {
		margin: 0 0 0.75rem;
		line-height: 1.2;
	}
	.logline {
		font-size: 1.1rem;
		line-height: 1.6;
		color: var(--text-muted, #9ca3af);
		margin: 0;
	}
	.buy-action {
		margin-top: 1.5rem;
	}
	.btn.primary {
		display: inline-block;
		padding: 0.7rem 1.4rem;
		border-radius: 6px;
		background: var(--accent, #f59e0b);
		color: #0f1115;
		font-weight: 600;
		text-decoration: none;
		font-size: 0.95rem;
	}
	.synopsis h2 {
		font-size: 1.15rem;
		margin: 0 0 0.75rem;
	}
	.synopsis p {
		line-height: 1.75;
		color: var(--text-muted, #9ca3af);
		margin: 0 0 2rem;
	}
	.progress-panel {
		padding: 1.25rem 1.5rem;
		border: 1px solid var(--border, #262b36);
		border-radius: 8px;
		background: var(--surface, #161920);
	}
	.progress-labels {
		display: flex;
		justify-content: space-between;
		font-size: 0.875rem;
		color: var(--text-muted, #9ca3af);
		margin-bottom: 0.5rem;
	}
	.progress-track {
		height: 6px;
		border-radius: 999px;
		background: #262b36;
		overflow: hidden;
	}
	.progress-fill {
		height: 100%;
		background: var(--accent, #f59e0b);
	}
	.release-note {
		font-size: 0.9rem;
		color: var(--accent, #f59e0b);
	}

	@media (max-width: 640px) {
		.book-head.has-cover {
			grid-template-columns: 1fr;
		}
		.cover-thumb {
			max-width: 140px;
		}
	}
</style>