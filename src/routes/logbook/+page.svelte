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
				onclick={() => (selectedTag = null)}
			>
				All ({posts.length})
			</button>
			{#each allTags as tag (tag)}
				<button
					type="button"
					class:active={selectedTag === tag}
					onclick={() => (selectedTag = selectedTag === tag ? null : tag)}
				>
					#{tag}
				</button>
			{/each}
		</div>
	{/if}
</header>

{#if filteredPosts.length === 0}
	<p class="muted">No posts match this filter.</p>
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
					<p>{post.summary}</p>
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
		border-bottom: 1px solid var(--border, #262b36);
		margin-bottom: 2rem;
	}
	.title-row {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: baseline;
		gap: 1rem;
	}
	.rss-link {
		color: var(--accent, #f59e0b);
		text-decoration: none;
		font-size: 0.9rem;
	}
	.lead {
		color: var(--text-muted, #9ca3af);
		margin: 0.5rem 0 1.25rem;
	}
	.tag-bar {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}
	.tag-bar button {
		background: var(--surface, #161920);
		color: var(--text-muted, #9ca3af);
		border: 1px solid var(--border, #262b36);
		border-radius: 999px;
		padding: 0.3rem 0.75rem;
		font-size: 0.825rem;
		cursor: pointer;
	}
	.tag-bar button.active {
		border-color: var(--accent, #f59e0b);
		color: var(--accent, #f59e0b);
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
		border-bottom: 1px solid var(--border, #262b36);
	}
	.post-meta,
	.muted {
		font-size: 0.875rem;
		color: var(--text-muted, #9ca3af);
	}
	h2 {
		margin: 0.35rem 0 0.5rem;
	}
	h2 a {
		color: var(--text, #f3f4f6);
		text-decoration: none;
	}
	h2 a:hover {
		color: var(--accent, #f59e0b);
	}
	.tags {
		display: flex;
		gap: 0.5rem;
		margin-top: 0.75rem;
	}
	.tag {
		font-size: 0.78rem;
		color: var(--accent, #f59e0b);
	}
</style>