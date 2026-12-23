<script lang="ts">
	import { resolve } from '$app/paths';
	import ProgressBar from '#lib/components/ProgressBar.svelte';
	import WorkStatusBadge from '#lib/components/WorkStatusBadge.svelte';
	import { site } from '#lib/data/site.ts';
	import { SAGA_CANTOS, SAGA_CANTO_ORDER, sagaMetadata, works } from '#lib/data/works.ts';
	import { isVisibleOnRoadmap } from '#lib/utils/functions/isVisibleOnRoadmap.ts';
	import { sortWorks } from '#lib/utils/functions/sortWorks.ts';

	const cantoGroups = SAGA_CANTO_ORDER.map((cantoId) => ({
		meta: SAGA_CANTOS[cantoId],
		items: sortWorks(works.filter((work) => work.canto === cantoId && isVisibleOnRoadmap(work)))
	})).filter((group) => group.items.length > 0);
</script>

<svelte:head>
	<title>Books &amp; Saga Roadmap — {site.authorName}</title>
	<meta name="description" content="Current status and reading order for {sagaMetadata.title}." />
</svelte:head>

<header class="page-head">
	<h1>{sagaMetadata.title}</h1>
	<p class="lead">{sagaMetadata.elevatorPitch}</p>
</header>

<div class="cantos-stack">
	{#each cantoGroups as group (group.meta.id)}
		<section class="canto-section" aria-labelledby="heading-{group.meta.id}">
			<header class="canto-head">
				<span class="canto-label">
					{group.meta.label} · Verses {group.meta.verses[0]}–{group.meta.verses[2]}
				</span>
				<h2 id="heading-{group.meta.id}">{group.meta.title}</h2>
			</header>

			<div class="works-grid">
				{#each group.items as work (work.slug)}
					<article class="work-card" class:is-collection={work.kind === 'collection'}>
						<div class="card-top">
							<span class="order">{work.seriesOrder} · {work.format}</span>
							<WorkStatusBadge status={work.status} />
						</div>

						<h3>
							<a href={resolve('/books/[slug]', { slug: work.slug })}>{work.title}</a>
						</h3>
						<p class="logline">{work.logline}</p>

						{#if typeof work.progress === 'number'}
							<ProgressBar
                label={featuredWork.releaseNote}
                progress={featuredWork.progress}
                ariaLabel="Drafting Progress"
              />
						{:else}
							<p class="release-note">{work.releaseNote}</p>
						{/if}

						{#if typeof work.progress === 'number' && work.progress > 0}
							<a class="details-link" href={resolve('/books/[slug]', { slug: work.slug })}>
								View Details →
							</a>
						{/if}
					</article>
				{/each}
			</div>
		</section>
	{/each}
</div>

<style>
	.page-head {
		padding: 1.5rem 0 2rem;
		border-bottom: 1px solid var(--border, #262b36);
		margin-bottom: 2.5rem;
	}
	.lead {
		color: var(--text-muted, #9ca3af);
		max-width: 62ch;
		line-height: 1.65;
	}
	.cantos-stack {
		display: grid;
		gap: 3rem;
	}
	.canto-head {
		margin-bottom: 1.25rem;
		padding-bottom: 0.75rem;
		border-bottom: 1px solid var(--border, #262b36);
	}
	.canto-label {
		display: block;
		font-size: 0.8rem;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--accent, #f59e0b);
		margin-bottom: 0.25rem;
	}
	.canto-head h2 {
		margin: 0;
		font-size: 1.5rem;
		color: var(--text, #f3f4f6);
	}
	.works-grid {
		display: grid;
		gap: 1.5rem;
	}
	.work-card {
		padding: 1.75rem;
		border: 1px solid var(--border, #262b36);
		border-radius: 8px;
		background: var(--surface, #161920);
	}
	.work-card.is-collection {
		border-style: dashed;
		background: rgba(22, 25, 32, 0.7);
	}
	.card-top {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 1rem;
		margin-bottom: 0.75rem;
	}
	.order {
		font-size: 0.85rem;
		color: var(--text-muted, #9ca3af);
	}
	h3 {
		margin: 0 0 0.5rem;
		font-size: 1.25rem;
	}
	h3 a {
		color: var(--text, #f3f4f6);
		text-decoration: none;
	}
	h3 a:hover {
		color: var(--accent, #f59e0b);
	}
	.logline {
		color: var(--text-muted, #9ca3af);
		line-height: 1.6;
		margin: 0 0 1.25rem;
	}
	.release-note {
		font-size: 0.875rem;
		color: var(--accent, #f59e0b);
		margin: 0 0 1rem;
	}
	.details-link {
		color: var(--accent, #f59e0b);
		text-decoration: none;
		font-weight: 500;
		font-size: 0.9rem;
	}
	.details-link:hover {
		text-decoration: underline;
	}
</style>