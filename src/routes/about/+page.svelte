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
		max-width: var(--prose-width);
		margin: 0 auto;
		padding: 1rem 0 3rem;
	}
	.about-head {
		padding-bottom: 2rem;
		border-bottom: 1px solid var(--color-border);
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
		border: 1px solid var(--color-border);
		border-radius: var(--radius-xl);
		overflow: hidden;
		background: var(--color-surface);
		transition: border-color var(--transition-fast);
	}
	.author-photo img {
		display: block;
		width: 100%;
		aspect-ratio: 4 / 5;
		height: auto;
		border-radius: calc(var(--radius-lg) - 1px);
		object-fit: cover;
		object-position: top center;
	}
	.about-intro {
		text-align: left;
	}
	h1 {
		margin: 0 0 0.75rem;
		line-height: 1.2;
	}
	.lead {
		font-size: 1.1rem;
		line-height: 1.65;
		color: var(--color-text-muted);
		margin: 0;
	}
	.bio {
		text-align: left;
		line-height: 1.7;
	}

	@media (max-width: 47.99rem) {
		.about-head.has-photo {
			grid-template-columns: 1fr;
		}
		.about-intro {
			text-align: center;
		}
		.author-photo {
			max-width: 200px;
			margin-inline: auto;
		}
	}
</style>