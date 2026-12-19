<script lang="ts">
	import { resolve } from '$app/paths';
	import { site } from '#lib/data/site.ts';
	import { sagaMetadata, works } from '#lib/data/works.ts';
</script>

<svelte:head>
	<title>Books &amp; Saga Roadmap — {site.authorName}</title>
	<meta name="description" content="Current status and reading order for {sagaMetadata.title}." />
</svelte:head>

<header class="page-head">
	<h1>{sagaMetadata.title}</h1>
	<p class="lead">{sagaMetadata.elevatorPitch}</p>
</header>

<div class="works-grid">
	{#each works as work (work.slug)}
		<article class="work-card">
			<div class="card-top">
				<span class="order">{work.seriesOrder} · {work.format}</span>
				<span class="status status-{work.status.toLowerCase()}">{work.status}</span>
			</div>

			<h2>
				<a href={resolve('/books/[slug]', { slug: work.slug })}>{work.title}</a>
			</h2>
			<p class="logline">{work.logline}</p>

			{#if typeof work.progress === 'number'}
				<div class="progress-wrap">
					<div class="progress-labels">
						<span>{work.releaseNote}</span>
						<span>{work.progress}%</span>
					</div>
					<div class="progress-track">
						<div class="progress-fill" style="width: {work.progress}%"></div>
					</div>
				</div>
			{:else}
				<p class="release-note">{work.releaseNote}</p>
			{/if}

			<a class="details-link" href={resolve('/books/[slug]', { slug: work.slug })}>
				View Details →
			</a>
		</article>
	{/each}
</div>

<style>
	.page-head {
		padding: 1.5rem 0 2rem;
		border-bottom: 1px solid var(--border, #262b36);
		margin-bottom: 2rem;
	}
	.lead {
		color: var(--text-muted, #9ca3af);
		max-width: 62ch;
		line-height: 1.65;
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
	h2 {
		margin: 0 0 0.5rem;
	}
	h2 a {
		color: var(--text, #f3f4f6);
		text-decoration: none;
	}
	h2 a:hover {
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
	.progress-wrap {
		margin-bottom: 1.25rem;
	}
	.progress-labels {
		display: flex;
		justify-content: space-between;
		font-size: 0.85rem;
		color: var(--text-muted, #9ca3af);
		margin-bottom: 0.4rem;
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