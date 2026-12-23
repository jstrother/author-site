<script lang="ts">
	import { resolve } from '$app/paths';
	import CoverThumbnail from '#lib/components/CoverThumbnail.svelte';
	import ProgressBar from '#lib/components/ProgressBar.svelte';
	import RetiredAnthologyNotice from '#lib/components/RetiredAnthologyNotice.svelte';
	import WorkStatusBadge from '#lib/components/WorkStatusBadge.svelte';
	import { site } from '#lib/data/site.ts';
	import { SAGA_CANTOS, getBuyLinks, works } from '#lib/data/works.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const work = $derived(data.work);
	const canto = $derived(SAGA_CANTOS[work.canto]);
	const canBuy = $derived(getBuyLinks(work).length > 0);
	const isRetired = $derived(work.kind === 'standalone' && work.availableIndividually === false);
	const collection = $derived(
		work.collectedIn ? works.find((item) => item.slug === work.collectedIn) : undefined
	);
	const collectedStories = $derived(
		work.kind === 'collection' ? works.filter((item) => item.collectedIn === work.slug) : []
	);
</script>

<svelte:head>
	<title>{work.title} — {site.authorName}</title>
	<meta name="description" content={work.logline} />
</svelte:head>

<article class="book-detail">
	<a class="back-link" href={resolve('/books')}>← Back to Books &amp; Saga Roadmap</a>

	<header class="book-head" class:has-cover={Boolean(work.coverImage)}>
		{#if work.coverImage}
			<CoverThumbnail
				slug={work.slug}
				title={work.title}
				src={work.coverImage}
				width={240}
				height={360}
				maxWidth="140px"
				caption="View full cover →"
			/>
		{/if}

		<div class="book-summary">
			<div class="meta-row">
				<span class="order">{work.seriesOrder} · {work.format}</span>
				<WorkStatusBadge status={work.status} />
			</div>
			<p class="canto-context">{canto.label} · {canto.title}</p>
			<h1>{work.title}</h1>
			<p class="logline">{work.logline}</p>

			{#if isRetired && collection}
				<div class="buy-action">
					<RetiredAnthologyNotice {collection} variant="inline" />
				</div>
			{:else if canBuy}
				<div class="buy-action">
					<a class="btn primary" href={resolve('/books/[slug]/buy', { slug: work.slug })}>
						Buy Now →
					</a>
				</div>
			{/if}
		</div>
	</header>

	<section class="synopsis">
		<h2>About the {work.kind === 'collection' ? 'Collection' : 'Book'}</h2>
		<p>{work.synopsis}</p>
	</section>

	{#if collectedStories.length > 0}
		<section class="contents-panel">
			<h2>Included Stories</h2>
			<ul class="contents-list">
				{#each collectedStories as story (story.slug)}
					<li>
						<a href={resolve('/books/[slug]', { slug: story.slug })}>{story.title}</a>
						<span class="story-meta">
							{story.placement ?? 'Interlude'} · {story.format}
						</span>
					</li>
				{/each}
			</ul>
		</section>
	{/if}

	{#if typeof work.progress === 'number'}
		<ProgressBar
      label={featuredWork.releaseNote}
      progress={featuredWork.progress}
      ariaLabel="Drafting Progress"
    />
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
	.meta-row {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		margin-bottom: 0.4rem;
	}
	.order {
		font-size: 0.85rem;
		color: var(--text-muted, #9ca3af);
	}
	.canto-context {
		font-size: 0.78rem;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--accent, #f59e0b);
		margin: 0 0 0.6rem;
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
	.synopsis h2,
	.contents-panel h2 {
		font-size: 1.15rem;
		margin: 0 0 0.75rem;
	}
	.synopsis p {
		line-height: 1.75;
		color: var(--text-muted, #9ca3af);
		margin: 0 0 2rem;
	}
	.contents-panel {
		padding: 1.25rem 1.5rem;
		border: 1px solid var(--border, #262b36);
		border-radius: 8px;
		background: var(--surface, #161920);
		margin-bottom: 2rem;
	}
	.contents-list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 0.75rem;
	}
	.contents-list li {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 1rem;
		padding-bottom: 0.75rem;
		border-bottom: 1px solid var(--border, #262b36);
	}
	.contents-list li:last-child {
		padding-bottom: 0;
		border-bottom: none;
	}
	.contents-list a {
		color: var(--text, #f3f4f6);
		text-decoration: none;
		font-weight: 500;
	}
	.contents-list a:hover {
		color: var(--accent, #f59e0b);
	}
	.story-meta {
		font-size: 0.8rem;
		color: var(--text-muted, #9ca3af);
		white-space: nowrap;
	}
	.release-note {
		font-size: 0.9rem;
		color: var(--accent, #f59e0b);
	}

	@media (max-width: 640px) {
		.book-head.has-cover {
			grid-template-columns: 1fr;
		}
	}
</style>