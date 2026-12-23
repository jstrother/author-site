<script lang="ts">
	import { resolve } from '$app/paths';
	import TagList from '#lib/components/TagList.svelte';
	import { site } from '#lib/data/site.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const PostContent = $derived(data.post.component);
</script>

<svelte:head>
	<title>{data.post.title} — Logbook — {site.siteTitle}</title>
	{#if data.post.summary}
		<meta name="description" content={data.post.summary} />
	{/if}
</svelte:head>

<article class="post">
	<header class="post-head">
		<a class="back-link" href={resolve('/logbook')}>
			&larr; All Logbook dispatches
		</a>
		<div class="post-meta">
			<time datetime={data.post.date}>{data.post.date}</time>
			{#if typeof data.post.readingTimeMinutes === 'number'}
				<span>&middot;</span>
				<span>{data.post.readingTimeMinutes} min read</span>
			{/if}
		</div>
		<h1>{data.post.title}</h1>
		{#if data.post.summary}
			<p class="lead">{data.post.summary}</p>
		{/if}
	</header>

	<div class="prose">
		<PostContent />
	</div>

	<footer class="post-footer">
		{#if data.post.tags?.length}
			<TagList tags={data.post.tags} />
		{/if}

		<a class="back-link" href={resolve('/logbook')}>
			&larr; Back to Logbook
		</a>
	</footer>
</article>

<style>
	.post {
		padding-block: 1rem 4rem;
		max-width: var(--prose-width);
		margin-inline: auto;
	}

	.post-head {
		padding-bottom: 1.75rem;
		border-bottom: 1px solid var(--color-border);
		margin-bottom: 2.5rem;
	}

	.back-link {
		display: inline-block;
		margin-bottom: 1rem;
		font-size: 0.92rem;
		color: var(--color-text-muted);
		text-decoration: none;
	}

	.back-link:hover,
	.back-link:focus-visible {
		color: var(--color-accent-hover);
		text-decoration: underline;
	}

	.post-meta {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-bottom: 0.5rem;
		font-size: 0.88rem;
		color: var(--color-text-muted);
	}

	h1 {
		margin: 0 0 0.75rem;
		font-size: clamp(1.9rem, 4vw, 2.6rem);
		line-height: 1.15;
	}

	.lead {
		margin: 0;
		color: var(--color-text-muted);
		line-height: 1.65;
	}

	.prose {
		margin-bottom: 3rem;
		text-align: left;
	}

	.post-footer {
		padding-top: 1.5rem;
		border-top: 1px solid var(--color-border);
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}

	.post-footer .back-link {
		margin-bottom: 0;
		align-self: flex-start;
	}

	@media (max-width: 47.99rem) {
		.post-meta {
			justify-content: center;
		}

		.post-footer .back-link {
			align-self: center;
		}
	}
</style>