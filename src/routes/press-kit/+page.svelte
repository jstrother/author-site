<script lang="ts">
	import { site } from '#lib/data/site.ts';
	import { sagaMetadata } from '#lib/data/works.ts';

	let copiedKey = $state<string | null>(null);

	async function copyText(key: string, text: string) {
		await navigator.clipboard.writeText(text);
		copiedKey = key;
		setTimeout(() => {
			if (copiedKey === key) copiedKey = null;
		}, 2000);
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
			{copiedKey === 'short' ? 'Copied' : 'Copy Bio'}
		</button>
	</div>
	<p>{site.shortBio}</p>
</section>

<section class="bio-card">
	<div class="card-head">
		<h2>Standard Bio</h2>
		<button type="button" onclick={() => copyText('standard', site.standardBio)}>
			{copiedKey === 'standard' ? 'Copied' : 'Copy Bio'}
		</button>
	</div>
	<p>{site.standardBio}</p>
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