<script lang="ts">
	import { resolve } from '$app/paths';
	import { site } from '#lib/data/site.ts';
	import { getAllPosts } from '#lib/utils/posts.ts';

	const posts = getAllPosts();
	const allTags = Array.from(new Set(posts.flatMap((post) => post.tags ?? []))).sort();

	let selectedTag = $state<string | null>(null);

	const filteredPosts = $derived(
		selectedTag ? posts.filter((post) => post.tags?.includes(selectedTag!)) : posts
	);
</script>

<svelte:head>
	<title>Logbook &amp; Field Notes — {site.authorName}</title>
	<meta name="description" content="Progress updates, worldbuilding notes, and essays on craft." />
</svelte:head>

<header class="page-head">
	<div class="title-row">
		<h1>Logbook &amp; Field Notes</h1>
		<a class="rss-link" href={resolve('/rss.xml')}>Subscribe via RSS</a>
	</div>
	<p class="lead">Dispatches on drafting milestones, worldbuilding, and narrative craft.</p>

	{#if allTags.length > 0}
		<div class="tag-bar" role="group" aria-label="Filter posts by tag">
			<button
				type="button"
				class:active={selectedTag === null}
				aria-pressed={selectedTag === null}
				onclick={() => (selectedTag = null)}
			>
				All ({posts.length})
			</button>
			{#each allTags as tag (tag)}
				<button
					type="button"
					class:active={selectedTag === tag}
					aria-pressed={selectedTag === tag}
					onclick={() => (selectedTag = selectedTag === tag ? null : tag)}
				>
					#{tag}
				</button>
			{/each}
		</div>
	{/if}
</header>

<p class="filter-status muted" role="status" aria-live="polite">
	{#if selectedTag}
		Showing {filteredPosts.length}
		{filteredPosts.length === 1 ? 'dispatch' : 'dispatches'} tagged #{selectedTag}.
	{:else}
		Showing all {filteredPosts.length}
		{filteredPosts.length === 1 ? 'dispatch' : 'dispatches'}.
	{/if}
</p>

{#if filteredPosts.length === 0}
	<p class="muted empty-state">No posts match this filter.</p>
{:else}
	<ul class="post-list">
		{#each filteredPosts as post (post.slug)}
			<li>
				<article>
					<div class="post-meta">
						<time datetime={post.date}>{post.date}</time>
						<span>·</span>
						<span>{post.readingTimeMinutes} min read</span>
					</div>
					<h2>
						<a href={resolve('/logbook/[slug]', { slug: post.slug })}>{post.title}</a>
					</h2>
					<p class="summary">{post.summary}</p>
					{#if post.tags && post.tags.length > 0}
						<div class="tags">
							{#each post.tags as tag (tag)}
								<span class="tag">#{tag}</span>
							{/each}
						</div>
					{/if}
				</article>
			</li>
		{/each}
	</ul>
{/if}

<style>
	.page-head {
		padding: 1.5rem 0 1.75rem;
		border-bottom: 1px solid var(--color-border);
		margin-bottom: 1.5rem;
	}
	.title-row {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: baseline;
		gap: 1rem;
	}
	.title-row h1 {
		margin: 0;
	}
	.rss-link {
		color: var(--color-accent);
		text-decoration: none;
		font-size: 0.9rem;
		font-weight: 500;
	}
	.rss-link:hover,
	.rss-link:focus-visible {
		color: var(--color-accent-hover);
		text-decoration: underline;
	}
	.lead {
		color: var(--color-text-muted);
		max-width: var(--prose-width);
		margin: 0.5rem 0 1.25rem;
	}
	.tag-bar {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}
	.tag-bar button {
		background: var(--color-surface);
		color: var(--color-text-muted);
		border: 1px solid var(--color-border);
		border-radius: 999px;
		padding: 0.32rem 0.8rem;
		font-family: var(--font-sans);
		font-size: 0.825rem;
		font-weight: 500;
		cursor: pointer;
		transition:
			background-color var(--transition-fast),
			border-color var(--transition-fast),
			color var(--transition-fast);
	}
	.tag-bar button:hover,
	.tag-bar button:focus-visible {
		background: var(--color-surface-elevated);
		border-color: var(--color-border-strong);
		color: var(--color-text);
	}
	.tag-bar button.active {
		background: var(--color-accent-soft);
		border-color: var(--color-border-strong);
		color: var(--color-accent);
		font-weight: 600;
	}
	.filter-status {
		margin: 0 0 1.5rem;
	}
	.post-list {
		list-style: none;
		padding: 0;
		margin: 0;
		display: grid;
		gap: 1.75rem;
	}
	.post-list li {
		padding-bottom: 1.75rem;
		border-bottom: 1px solid var(--color-border);
	}
	.post-list li:last-child {
		border-bottom: none;
		padding-bottom: 0.5rem;
	}
	.post-meta,
	.muted {
		font-size: 0.875rem;
		color: var(--color-text-muted);
	}
	h2 {
		margin: 0.35rem 0 0.5rem;
		font-size: 1.35rem;
		line-height: 1.3;
	}
	h2 a {
		color: var(--color-accent);
		text-decoration: none;
	}
	h2 a:hover,
	h2 a:focus-visible {
		color: var(--color-accent-hover);
    text-decoration: underline;
	}
	.summary {
		margin: 0;
		color: var(--color-text-muted);
		max-width: var(--prose-width);
		line-height: 1.65;
	}
	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem 0.65rem;
		margin-top: 0.85rem;
	}
	.tag {
		font-size: 0.78rem;
		color: var(--color-accent);
		background: var(--color-surface);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-sm);
		padding: 0.15rem 0.5rem;
	}
	.empty-state {
		padding: 2rem 1.5rem;
		border: 1px dashed var(--color-border);
		border-radius: var(--radius-sm);
		background: var(--color-surface);
	}

	@media (max-width: 47.99rem) {
		.title-row,
		.tag-bar,
		.tags {
			justify-content: center;
		}
		.summary {
			margin-inline: auto;
		}
	}
</style>