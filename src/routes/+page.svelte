<script lang="ts">
	import { resolve } from '$app/paths';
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
		<a class="btn secondary" href={resolve('/logbook')}>Read the logbook</a>
	</div>
</section>

{#if featuredWork}
	<section class="panel">
		<div class="panel-header">
			<span class="badge">{featuredWork.status}</span>
			<span class="meta">{featuredWork.seriesOrder} · {featuredWork.format}</span>
		</div>
		<h2>{featuredWork.title}</h2>
		<p>{featuredWork.logline}</p>

		{#if typeof featuredWork.progress === 'number'}
			<div class="progress-wrap" aria-label="Drafting progress">
				<div class="progress-labels">
					<span>{featuredWork.releaseNote}</span>
					<span>{featuredWork.progress}%</span>
				</div>
				<div class="progress-track">
					<div class="progress-fill" style="width: {featuredWork.progress}%"></div>
				</div>
			</div>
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
		border-bottom: 1px solid var(--border, #262b36);
	}
	.eyebrow {
		text-transform: uppercase;
		letter-spacing: 0.08em;
		font-size: 0.8rem;
		color: var(--accent, #f59e0b);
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
		color: var(--text-muted, #9ca3af);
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
		border-radius: 6px;
		font-weight: 600;
		text-decoration: none;
		font-size: 0.95rem;
	}
	.btn.primary {
		background: var(--accent, #f59e0b);
		color: #0f1115;
	}
	.btn.secondary {
		border: 1px solid var(--border, #262b36);
		color: var(--text, #f3f4f6);
	}
	.panel {
		margin: 2.5rem 0;
		padding: 1.75rem;
		border: 1px solid var(--border, #262b36);
		border-radius: 8px;
		background: var(--surface, #161920);
	}
	.panel-header {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		margin-bottom: 0.75rem;
	}
	.badge {
		font-size: 0.75rem;
		font-weight: 600;
		padding: 0.2rem 0.55rem;
		border-radius: 999px;
		background: rgba(245, 158, 11, 0.15);
		color: var(--accent, #f59e0b);
	}
	.meta,
	.post-meta,
	.muted {
		font-size: 0.875rem;
		color: var(--text-muted, #9ca3af);
	}
	.panel h2 {
		margin: 0 0 0.5rem;
	}
	.progress-wrap {
		margin: 1.25rem 0;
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
		border-bottom: 1px solid var(--border, #262b36);
	}
	.post-list h3 {
		margin: 0.35rem 0 0.5rem;
	}
	.post-list h3 a,
	.text-link {
		color: var(--accent, #f59e0b);
		text-decoration: none;
	}
	.post-list h3 a:hover,
	.text-link:hover {
		text-decoration: underline;
	}
</style>