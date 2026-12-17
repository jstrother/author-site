<script lang="ts">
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
		<article id={work.slug} class="work-card">
			<div class="card-top">
				<span class="order">{work.seriesOrder} · {work.format}</span>
				<span class="status status-{work.status.toLowerCase()}">{work.status}</span>
			</div>

			<h2>{work.title}</h2>
			<p class="logline">{work.logline}</p>
			<p class="synopsis">{work.synopsis}</p>

			{#if typeof work.progress === 'number' && work.progress > 0}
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

			{#if work.buyLinks && work.buyLinks.length > 0}
				<div class="buy-links">
					{#each work.buyLinks as link (link.url)}
						<a href={link.url} rel="external noopener noreferrer" target="_blank">{link.label}</a>
					{/each}
				</div>
			{/if}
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
	.logline {
		font-weight: 500;
		margin: 0 0 0.75rem;
	}
	.synopsis {
		color: var(--text-muted, #9ca3af);
		line-height: 1.65;
		margin: 0 0 1.25rem;
	}
	.release-note {
		font-size: 0.875rem;
		color: var(--accent, #f59e0b);
		margin: 0;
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
	.buy-links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		margin-top: 1.25rem;
	}
	.buy-links a {
		padding: 0.45rem 0.9rem;
		border-radius: 6px;
		background: var(--accent, #f59e0b);
		color: #0f1115;
		font-weight: 600;
		font-size: 0.875rem;
		text-decoration: none;
	}
</style>