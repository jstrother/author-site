<script lang="ts">
	import { site } from '#lib/data/site.ts';
	import { sagaMetadata } from '#lib/data/works.ts';

	let copiedKey = $state<string | null>(null);
	let copyErrorKey = $state<string | null>(null);
	let copyError = $state<string | null>(null);

	async function copyText(key: string, text: string) {
		copyError = null;
		copyErrorKey = null;
		try {
			await navigator.clipboard.writeText(text);
			copiedKey = key;
			setTimeout(() => {
				if (copiedKey === key) copiedKey = null;
			}, 2000);
		} catch {
			copiedKey = null;
			copyErrorKey = key;
			copyError = 'Could not copy automatically. Select and copy the bio text manually.';
		}
	}
</script>

<svelte:head>
	<title>Press Kit — {site.authorName}</title>
	<meta name="description" content="Approved author bios and project facts for {site.authorName}." />
</svelte:head>

<header class="page-head">
	<h1>Press Kit</h1>
	<p class="lead">Approved bios and quick reference details for event programs, interviews, and listings.</p>
</header>

<section class="bio-card">
	<div class="card-head">
		<h2>Short Bio</h2>
		<button type="button" onclick={() => copyText('short', site.shortBio)}>
			{copiedKey === 'short' ? 'Copied' : 'Copy Short Bio'}
		</button>
	</div>
	<p>{site.shortBio}</p>
	{#if copyError && copyErrorKey === 'short'}
		<p class="copy-error" role="status" aria-live="polite">{copyError}</p>
	{/if}
</section>

<section class="bio-card">
	<div class="card-head">
		<h2>Standard Bio</h2>
		<button type="button" onclick={() => copyText('standard', site.standardBio)}>
			{copiedKey === 'standard' ? 'Copied' : 'Copy Standard Bio'}
		</button>
	</div>
	<p>{site.standardBio}</p>
	{#if copyError && copyErrorKey === 'standard'}
		<p class="copy-error" role="status" aria-live="polite">{copyError}</p>
	{/if}
</section>

<section class="facts">
	<h2>Quick Facts</h2>
	<ul>
		<li><strong>Name:</strong> {site.authorName}</li>
		<li><strong>Genre:</strong> {site.genre}</li>
		<li><strong>Current Project:</strong> {sagaMetadata.title}</li>
		<li><strong>Location:</strong> {site.location}</li>
	</ul>
</section>

<style>
	.page-head {
		padding: 1.5rem 0 2rem;
		border-bottom: 1px solid var(--color-border);
		margin-bottom: 2rem;
	}

	.lead {
		color: var(--color-text-muted);
		max-width: var(--prose-width);
		margin: 0.5rem 0 0;
	}

	.bio-card,
	.facts {
		padding: 1.5rem;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		background: var(--color-surface);
		margin-bottom: 1.5rem;
		text-align: left;
	}

	.card-head {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem 1rem;
		margin-bottom: 0.85rem;
	}

	.card-head h2,
	.facts h2 {
		margin: 0;
		font-size: 1.2rem;
	}

	.bio-card p {
		margin: 0;
		color: var(--color-text);
		max-width: var(--prose-width);
		line-height: 1.7;
	}

	.bio-card button {
		padding: 0.45rem 0.85rem;
		border-radius: var(--radius-sm);
		border: 1px solid var(--color-border);
		background: var(--color-surface-button);
		color: var(--color-text);
		font-family: var(--font-sans);
		font-size: 0.875rem;
		font-weight: 600;
		cursor: pointer;
		transition:
			background-color var(--transition-fast),
			border-color var(--transition-fast),
			color var(--transition-fast);
	}

	.bio-card button:hover,
	.bio-card button:focus-visible {
		background: var(--color-surface-button-hover);
		border-color: var(--color-border-strong);
		color: var(--color-accent-hover);
	}

	.copy-error {
		margin-top: 0.75rem;
		font-size: 0.875rem;
		color: var(--color-accent-hover);
	}

	.facts ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 0.6rem;
	}

	.facts li {
		color: var(--color-text-muted);
	}

	.facts strong {
		color: var(--color-text);
	}

	@media (max-width: 47.99rem) {
		.card-head {
			justify-content: flex-start;
		}
	}
</style>