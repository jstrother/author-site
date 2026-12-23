<script lang="ts">
	import { resolve } from '$app/paths';
	import { site } from '#lib/data/site.ts';
	import { tagToSlug } from '#lib/utils/posts.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{data.tag} — Logbook — {site.siteTitle}</title>
	<meta
		name="description"
		content={`Logbook dispatches tagged with "${data.tag}".`}
	/>
</svelte:head>

<section class="tag-page">
	<header class="page-head">
		<a class="back-link" href={resolve('/logbook')}>
			&larr; All Logbook dispatches
		</a>
		<p class="eyebrow">Tag Archive</p>
		<h1>{data.tag}</h1>
		<p class="lead">
			{data.posts.length}
			{data.posts.length === 1 ? 'dispatch' : 'dispatches'} filed under
			<strong>{data.tag}</strong>.
		</p>
	</header>

	{#if data.posts.length === 0}
		<p class="empty-state">No dispatches are currently filed under this tag.</p>
	{:else}
		<ul class="post-list">
			{#each data.posts as post (post.slug)}
				<li class="post-card">
					<div class="post-meta">
						<time datetime={post.date}>{post.date}</time>
						{#if typeof post.readingTimeMinutes === 'number'}
							<span>&middot;</span>
							<span>{post.readingTimeMinutes} min read</span>
						{/if}
					</div>

					<h2>
						<a href={resolve('/logbook/[slug]', { slug: post.slug })}>
							{post.title}
						</a>
					</h2>

					{#if post.summary}
						<p class="post-summary">{post.summary}</p>
					{/if}

					{#if post.tags?.length}
						<ul class="tag-list" aria-label="Post tags">
							{#each post.tags as tag (tag)}
								{@const slug = tagToSlug(tag)}
								<li>
									<a
										class="tag-pill"
										class:is-active={slug === data.slug}
										aria-current={slug === data.slug ? 'page' : undefined}
										href={resolve('/logbook/tags/[tag]', { tag: slug })}
									>
										{tag}
									</a>
								</li>
							{/each}
						</ul>
					{/if}
				</li>
			{/each}
		</ul>
	{/if}
</section>

<style>
	.tag-page {
		padding-block: 1rem 4rem;
	}

	.page-head {
		padding-bottom: 1.75rem;
		border-bottom: 1px solid var(--color-border);
		margin-bottom: 2rem;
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

	.eyebrow {
		margin: 0 0 0.35rem;
		font-size: 0.8rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--color-accent);
	}

	h1 {
		margin: 0 0 0.5rem;
		font-size: clamp(1.9rem, 4vw, 2.6rem);
		line-height: 1.15;
	}

	.lead {
		max-width: var(--prose-width);
		margin: 0;
		color: var(--color-text-muted);
	}

	.lead strong {
		color: var(--color-text);
	}

	.post-list {
		list-style: none;
		padding: 0;
		margin: 0;
		display: grid;
		gap: 1.25rem;
	}

	.post-card {
		position: relative;
		isolation: isolate;
		background-color: var(--color-surface);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		padding: 1.5rem;
		transition:
			border-color var(--transition-fast),
			background-color var(--transition-fast);
	}

	.post-card:hover,
	.post-card:focus-within {
		background-color: var(--color-surface-elevated);
		border-color: var(--color-border-strong);
	}

	.post-meta {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-bottom: 0.5rem;
		font-size: 0.88rem;
		color: var(--color-text-muted);
	}

	h2 {
		margin: 0 0 0.5rem;
		font-size: 1.3rem;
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

	.post-summary {
		max-width: var(--prose-width);
		margin: 0 0 1rem;
		color: var(--color-text-muted);
		line-height: 1.65;
		overflow-wrap: break-word;
	}

	.tag-list {
		list-style: none;
		padding: 0;
		margin: 0;
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.tag-pill {
		position: relative;
		isolation: isolate;
		display: inline-block;
		padding: 0.25rem 0.7rem;
		border-radius: 999px;
		background-color: var(--color-surface-button);
		border: 1px solid var(--color-border);
		color: var(--color-text-muted);
		font-size: 0.82rem;
		line-height: 1.4;
		text-decoration: none;
		transition:
			border-color var(--transition-fast),
			color var(--transition-fast),
			background-color var(--transition-fast);
	}

	.tag-pill:hover,
	.tag-pill:focus-visible {
		background-color: var(--color-surface-button-hover);
		border-color: var(--color-border-strong);
		color: var(--color-text);
	}

	.tag-pill.is-active {
		background-color: var(--color-accent-soft);
		border-color: var(--color-border-strong);
		color: var(--color-accent);
		font-weight: 600;
	}

	.empty-state {
		padding: 2rem 1.5rem;
		border: 1px dashed var(--color-border);
		border-radius: var(--radius-md);
		background-color: var(--color-surface);
		color: var(--color-text-muted);
		text-align: center;
	}

	@media (max-width: 47.99rem) {
		.post-meta,
		.tag-list {
			justify-content: center;
		}

		.post-summary {
			margin-inline: auto;
		}
	}
</style>