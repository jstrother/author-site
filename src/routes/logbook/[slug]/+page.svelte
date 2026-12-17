<script lang="ts">
	import { resolve } from '$app/paths';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const PostContent = $derived(data.post.component);
</script>

<svelte:head>
	<title>{data.post.title} — Jim Strother</title>
	<meta name="description" content={data.post.summary} />
</svelte:head>

<article class="post">
	<a class="back-link" href={resolve('/logbook')}>← Back to all dispatches</a>

	<header class="post-header">
		<div class="post-meta">
			<time datetime={data.post.date}>{data.post.date}</time>
			<span>·</span>
			<span>{data.post.readingTimeMinutes} min read</span>
		</div>
		<h1>{data.post.title}</h1>
		<p class="summary">{data.post.summary}</p>
	</header>

	<div class="prose">
		<PostContent />
	</div>

	{#if data.post.tags && data.post.tags.length > 0}
		<footer class="post-footer">
			{#each data.post.tags as tag (tag)}
				<span class="tag">#{tag}</span>
			{/each}
		</footer>
	{/if}
</article>

<style>
	.post {
		max-width: 68ch;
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
	.post-header {
		padding-bottom: 1.5rem;
		border-bottom: 1px solid var(--border, #262b36);
		margin-bottom: 2rem;
	}
	.post-meta {
		font-size: 0.875rem;
		color: var(--text-muted, #9ca3af);
	}
	h1 {
		margin: 0.5rem 0 0.75rem;
		line-height: 1.2;
	}
	.summary {
		font-size: 1.1rem;
		color: var(--text-muted, #9ca3af);
		line-height: 1.6;
		margin: 0;
	}
	.prose :global(h2) {
		margin-top: 2rem;
	}
	.prose :global(p),
	.prose :global(li) {
		line-height: 1.75;
	}
	.prose :global(a) {
		color: var(--accent, #f59e0b);
	}
	.post-footer {
		display: flex;
		gap: 0.65rem;
		margin-top: 2.5rem;
		padding-top: 1.25rem;
		border-top: 1px solid var(--border, #262b36);
	}
	.tag {
		font-size: 0.85rem;
		color: var(--accent, #f59e0b);
	}
</style>