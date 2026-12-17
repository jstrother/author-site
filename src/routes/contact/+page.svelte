<script lang="ts">
	import { resolve } from '$app/paths';
	import { site } from '#lib/data/site.ts';
</script>

<svelte:head>
	<title>Contact — {site.authorName}</title>
	<meta name="description" content="How to follow {site.authorName} and reach out." />
</svelte:head>

<section class="contact">
	<h1>Contact</h1>
	<p class="lead">
		To keep spam out of the inbox and protect uninterrupted drafting hours, this site doesn’t run a
		public contact form or publish a direct email address.
	</p>

	<div class="cards">
		<article class="card">
			<h2>Follow the Writing</h2>
			<p>
				New dispatches and drafting notes land in the <a href={resolve('/logbook')}>Logbook</a> and
				via the <a href={resolve('/rss.xml')}>RSS feed</a>. Once the companion Substack goes
				live, updates will cross-post there as well.
			</p>
		</article>

		<article class="card">
			<h2>Press, Events &amp; Inquiries</h2>
			<p>
				Looking for approved bios or quick project details? Start on the
				<a href={resolve('/press-kit')}>Press Kit</a> page, or reach out through your active social
				or newsletter channel.
			</p>
		</article>
	</div>
</section>

<style>
	.contact {
		max-width: 65ch;
		padding: 1.5rem 0 3rem;
	}
	.lead {
		color: var(--text-muted, #9ca3af);
		line-height: 1.7;
		margin-bottom: 2rem;
	}
	.cards {
		display: grid;
		gap: 1.25rem;
	}
	.card {
		padding: 1.5rem;
		border: 1px solid var(--border, #262b36);
		border-radius: 8px;
		background: var(--surface, #161920);
	}
	.card h2 {
		margin: 0 0 0.5rem;
		font-size: 1.1rem;
	}
	.card p {
		margin: 0;
		line-height: 1.7;
		color: var(--text-muted, #9ca3af);
	}
	a {
		color: var(--accent, #f59e0b);
	}
</style>