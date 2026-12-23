<script lang="ts">
	import { resolve } from '$app/paths';
	import type { SagaWork } from '#lib/data/works.ts';

	interface Props {
		collection: SagaWork;
		variant?: 'inline' | 'panel';
	}

	let { collection, variant = 'inline' }: Props = $props();
</script>

<div class="retired-notice" class:is-panel={variant === 'panel'}>
	{#if variant === 'panel'}
		<p>
			This standalone edition has been retired and is now collected in
			<strong>{collection.title}</strong>.
		</p>
	{:else}
		<p class="release-note">
			Now collected in <strong>{collection.title}</strong>.
		</p>
	{/if}
	<a class="btn primary" href={resolve('/books/[slug]', { slug: collection.slug })}>
		View {collection.title} →
	</a>
</div>

<style>
	.retired-notice.is-panel {
		padding: 1.5rem;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-sm);
		background: var(--color-surface);
	}
	.retired-notice p {
		margin: 0 0 0.75rem;
		color: var(--color-text-muted);
		line-height: 1.6;
	}
	.retired-notice .release-note {
		font-size: 0.9rem;
		color: var(--color-accent);
	}
	.btn.primary {
		display: inline-block;
		padding: 0.7rem 1.4rem;
		border-radius: var(--radius-sm);
		background: var(--color-accent);
		color: var(--color-bg);
		font-weight: 600;
		text-decoration: none;
		font-size: 0.95rem;
		transition: background-color var(--transition-fast);
	}
	.btn.primary:hover,
	.btn.primary:focus-visible {
		background: var(--color-accent-hover);
		color: var(--color-bg);
	}
</style>