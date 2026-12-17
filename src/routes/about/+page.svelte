<script lang="ts">
	import { resolve } from '$app/paths';
	import { site } from '#lib/data/site.ts';
</script>

<svelte:head>
	<title>About — {site.authorName}</title>
	<meta name="description" content="About science fiction author {site.authorName}." />
</svelte:head>

<article class="about">
	<h1>About</h1>

	<p>{site.standardBio}</p>

	<h2>About This Site</h2>
	<p>
		This workshop is built as a quiet, static reading room: no cookies, no analytics scripts, and no
		pop-ups. If you want to follow progress on the first draft, subscribe via the
		<a href={resolve('/rss.xml')}>RSS feed</a> or check the
		<a href={resolve('/logbook')}>logbook</a>.
	</p>

	<h2>Media &amp; Inquiries</h2>
	<p>
		For cover assets, approved bios, or interview details, visit the
		<a href={resolve('/press-kit')}>Press Kit</a>.
	</p>
</article>