<script lang="ts">
	import { resolve } from '$app/paths';
	import { tagToSlug } from '#lib/utils/posts.ts';

	interface Props {
		tags: string[];
		activeSlug?: string;
		prefixHash?: boolean;
	}

	let { tags, activeSlug, prefixHash = false }: Props = $props();
</script>

{#if tags.length > 0}
	<ul class="tag-list" aria-label="Post tags">
		{#each tags as tag (tag)}
			{@const slug = tagToSlug(tag)}
			{@const isActive = activeSlug !== undefined && slug === activeSlug}
			<li>
				<a
					class="tag-pill"
					class:is-active={isActive}
					aria-current={isActive ? 'page' : undefined}
					href={resolve('/logbook/tags/[tag]', { tag: slug })}
				>
					{prefixHash ? `#${tag}` : tag}
				</a>
			</li>
		{/each}
	</ul>
{/if}

<style>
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
		color: var(--color-accent-hover);
	}

	.tag-pill.is-active {
		background-color: var(--color-accent-soft);
		border-color: var(--color-border-strong);
		color: var(--color-accent);
		font-weight: 600;
	}

	@media (max-width: 47.99rem) {
		.tag-list {
			justify-content: center;
		}
	}
</style>