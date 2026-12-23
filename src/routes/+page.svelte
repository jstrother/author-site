<script lang="ts">
	import { resolve } from '$app/paths';
	import ProgressBar from '#lib/components/ProgressBar.svelte';
	import WorkStatusBadge from '#lib/components/WorkStatusBadge.svelte';
	import { site } from '#lib/data/site.ts';
	import { sagaMetadata, works } from '#lib/data/works.ts';
	import { getAllPosts } from '#lib/utils/posts.ts';

	const featuredWork = works[0];
	const recentPosts = getAllPosts().slice(0, 3);
</script>

<svelte:head>
	<title>{site.siteTitle}</title>
	<meta name="description" content={site.siteDescription} />
</svelte:head>

<section class="hero">
	<p class="eyebrow">Science Fiction · Worldbuilding · Field Notes</p>
	<h1>{sagaMetadata.tagline}</h1>
	<p class="lead">{sagaMetadata.elevatorPitch}</p>
	<div class="actions">
		<a class="btn primary" href={resolve('/books')}>Explore the Saga</a>
		<a
			class="btn btn-secondary"
			data-variant="clear"
			href={resolve('/logbook')}
		>
			Read the logbook
		</a>
	</div>
</section>

{#if featuredWork}
	<section class="panel">
		<div class="panel-header">
			<WorkStatusBadge status={featuredWork.status} />
			<span class="meta">{featuredWork.seriesOrder} · {featuredWork.format}</span>
		</div>
		<h2>{featuredWork.title}</h2>
		<p>{featuredWork.logline}</p>

		{#if typeof featuredWork.progress === 'number'}
			<ProgressBar
        label={featuredWork.releaseNote}
        progress={featuredWork.progress}
        ariaLabel="Drafting Progress"
      />
		{/if}

		<a class="text-link" href={resolve('/books')}>See full saga roadmap →</a>
	</section>
{/if}

<section class="recent">
	<div class="section-head">
		<h2>Recent Dispatches</h2>
		<a class="text-link" href={resolve('/rss.xml')}>RSS Feed</a>
	</div>

	{#if recentPosts.length === 0}
		<p class="muted">No dispatches published yet.</p>
	{:else}
		<ul class="post-list">
			{#each recentPosts as post (post.slug)}
				<li>
					<article>
						<div class="post-meta">
							<time datetime={post.date}>{post.date}</time>
							<span>·</span>
							<span>{post.readingTimeMinutes} min read</span>
						</div>
						<h3>
							<a href={resolve('/logbook/[slug]', { slug: post.slug })}>{post.title}</a>
						</h3>
						<p>{post.summary}</p>
					</article>
				</li>
			{/each}
		</ul>
	{/if}
</section>

<style>
	.hero {
		padding: 2.5rem 0 3rem;
		border-bottom: 1px solid var(--color-border);
	}
	.eyebrow {
		text-transform: uppercase;
		letter-spacing: 0.08em;
		font-size: 0.8rem;
		color: var(--color-accent);
		margin-bottom: 0.75rem;
	}
	h1 {
		font-size: clamp(2rem, 4vw, 2.75rem);
		line-height: 1.15;
		margin: 0 0 1rem;
	}
	.lead {
		font-size: 1.125rem;
		line-height: 1.65;
		color: var(--color-text-muted);
		max-width: 60ch;
		margin: 0 0 1.75rem;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.85rem;
	}
	.btn {
		display: inline-block;
		padding: 0.65rem 1.2rem;
		border-radius: var(--radius-sm);
		font-weight: 600;
		text-decoration: none;
		font-size: 0.95rem;
		border: 1px solid transparent;
		transition:
			background-color var(--transition-fast),
			border-color var(--transition-fast),
			color var(--transition-fast);
	}
	.btn.primary {
		background: var(--color-accent);
		color: var(--color-bg);
	}
	.btn.primary:hover,
	.btn.primary:focus-visible {
		background: var(--color-accent-hover);
		color: var(--color-bg);
	}
	.panel {
		margin: 2.5rem 0;
		padding: 1.75rem;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-sm);
		background: var(--color-surface);
	}
	.panel-header {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		margin-bottom: 0.75rem;
	}
	.meta,
	.post-meta,
	.muted {
		font-size: 0.875rem;
		color: var(--color-text-muted);
	}
	.panel h2 {
		margin: 0 0 0.5rem;
	}
	.section-head {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		margin-bottom: 1.25rem;
	}
	.post-list {
		list-style: none;
		padding: 0;
		margin: 0;
		display: grid;
		gap: 1.5rem;
	}
	.post-list li {
		padding-bottom: 1.5rem;
		border-bottom: 1px solid var(--color-border);
	}
	.post-list h3 {
		margin: 0.35rem 0 0.5rem;
	}
	.post-list h3 a,
	.text-link {
		color: var(--color-accent);
		text-decoration: none;
	}
	.post-list h3 a:hover,
	.post-list h3 a:focus-visible,
	.text-link:hover,
	.text-link:focus-visible {
		color: var(--color-accent-hover);
		text-decoration: underline;
	}
</style>