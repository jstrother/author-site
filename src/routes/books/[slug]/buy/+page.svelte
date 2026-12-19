<script lang="ts">
	import { resolve } from '$app/paths';
	import { site } from '#lib/data/site.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const work = $derived(data.work);
	const buyLinks = $derived(work.buyLinks ?? []);
</script>

<svelte:head>
	<title>Buy {work.title} — {site.authorName}</title>
	<meta name="description" content="Where to buy {work.title} in digital and print." />
</svelte:head>

<section class="buy-page">
	<a class="back-link" href={resolve('/books/[slug]', { slug: work.slug })}>
		← Back to {work.title}
	</a>

	<header class="buy-head">
		<span class="meta">{work.seriesOrder} · {work.format}</span>
		<h1>{work.title}</h1>
		<p class="logline">{work.logline}</p>
	</header>

	<div class="options">
		{#each buyLinks as link (link.url)}
			<a
				class="option-card"
				href={link.url}
				rel="external noopener noreferrer"
				target="_blank"
			>
				<div>
					<span class="format">{link.format}</span>
					<h2>{link.label}</h2>
					{#if link.note}
						<p class="note">{link.note}</p>
					{/if}
				</div>
				<span class="arrow" aria-hidden="true">→</span>
			</a>
		{/each}
	</div>
</section>