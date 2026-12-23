<script lang="ts">
	import { site } from '#lib/data/site.ts';
  import { sagaMetadata } from '#lib/data/works.ts';
  import { lowerFirst } from '#lib/utils/functions/lowerFirst.ts';
</script>

<svelte:head>
	<title>About — {site.authorName}</title>
	<meta name="description" content="About science fiction author {site.authorName}." />
</svelte:head>

<article class="about-page">
	<header class="about-head" class:has-photo={Boolean(site.authorPhoto)}>
		{#if site.authorPhoto}
			<figure class="author-photo">
				<img
					src={site.authorPhoto}
					alt="Portrait of {site.authorName}"
					width="320"
					height="400"
					decoding="async"
				/>
			</figure>
		{/if}

		<div class="about-intro">
			<h1>About {site.authorName}</h1>
			<p class="lead">
				Science fiction author writing <em>{sagaMetadata.title}</em>—{lowerFirst(sagaMetadata.elevatorPitch)}.
			</p>
		</div>
	</header>

	<section class="bio">
		<!-- Your existing bio paragraphs go here -->
	</section>
</article>

<style>
	.about-page {
		max-width: 65ch;
		margin: 0 auto;
		padding: 1rem 0 3rem;
	}
	.about-head {
		padding-bottom: 2rem;
		border-bottom: 1px solid var(--border, #262b36);
		margin-bottom: 2rem;
	}
	.about-head.has-photo {
		display: grid;
		grid-template-columns: minmax(140px, 200px) 1fr;
		gap: 1.75rem;
		align-items: center;
	}
	.author-photo {
		margin: 0;
		border: 1px solid var(--border, #262b36);
		border-radius: 8px;
		overflow: hidden;
		background: var(--surface, #161920);
	}
	.author-photo img {
		display: block;
		width: 100%;
		aspect-ratio: 4 / 5;
		height: auto;
		object-fit: cover;
		object-position: top center;
	}
	h1 {
		margin: 0 0 0.75rem;
		line-height: 1.2;
	}
	.lead {
		font-size: 1.1rem;
		line-height: 1.65;
		color: var(--text-muted, #9ca3af);
		margin: 0;
	}

	@media (max-width: 640px) {
		.about-head.has-photo {
			grid-template-columns: 1fr;
		}
		.author-photo {
			max-width: 200px;
		}
	}
</style>