<script lang="ts">
	import '../app.css';
	import { site } from '#lib/data/site.ts';
	import Footer from '#lib/components/Footer.svelte';
	import Header from '#lib/components/Header.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<meta name="author" content={site.authorName} />
  <link
    rel="alternate"
    type="application/rss+xml"
    title={site.siteTitle}
    href="/rss.xml"
  />
</svelte:head>

<div class="site-shell">
	<div class="starfield-backdrop" aria-hidden="true">
		<div class="dust-field"></div>
		<div class="stars stars-far"></div>
		<div class="stars stars-mid"></div>
		<div class="stars stars-near"></div>
		<div class="starfield-vignette"></div>
	</div>

	<Header />

	<main class="site-main">
		{@render children()}
	</main>

	<Footer />
</div>

<style>
	:global(html) {
		min-height: 100%;
		background: var(--color-bg, var(--bg, #0f1115));
	}

	:global(body) {
		margin: 0;
		min-height: 100%;
		background: transparent;
		color: var(--color-text, var(--text, #f3f4f6));
		font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
	}

	:global(*),
	:global(*::before),
	:global(*::after) {
		box-sizing: border-box;
	}

	.site-shell {
		position: relative;
		isolation: isolate;
		min-height: 100dvh;
		display: flex;
		flex-direction: column;
	}

	.starfield-backdrop {
		position: fixed;
		inset: 0;
		z-index: -1;
		pointer-events: none;
		overflow: hidden;
		background:
			radial-gradient(ellipse at 70% 15%, rgba(245, 158, 11, 0.08), transparent 55%),
			radial-gradient(ellipse at 20% 80%, rgba(56, 189, 248, 0.06), transparent 50%),
			var(--color-bg, var(--bg, #0f1115));
	}

	.dust-field {
		position: absolute;
		inset: -25%;
		background:
			radial-gradient(ellipse 46% 34% at 24% 28%, rgba(245, 158, 11, 0.06), transparent 72%),
			radial-gradient(ellipse 52% 40% at 78% 66%, rgba(56, 189, 248, 0.05), transparent 74%),
			radial-gradient(ellipse 38% 32% at 56% 18%, rgba(148, 163, 184, 0.045), transparent 70%);
		filter: blur(28px);
		will-change: transform;
		animation: drift-dust 320s ease-in-out infinite alternate;
	}

	.stars {
		position: absolute;
		inset: -25%;
		background-repeat: repeat;
		will-change: transform;
	}

	.stars-far {
		background-image:
			radial-gradient(1px 1px at 24px 38px, rgba(243, 244, 246, 0.45), transparent),
			radial-gradient(1px 1px at 112px 86px, rgba(243, 244, 246, 0.3), transparent),
			radial-gradient(1px 1px at 184px 154px, rgba(245, 158, 11, 0.35), transparent),
			radial-gradient(1px 1px at 68px 196px, rgba(243, 244, 246, 0.25), transparent);
		background-size: 220px 220px;
		opacity: 0.85;
		animation: drift-far 240s linear infinite;
	}

	.stars-mid {
		background-image:
			radial-gradient(1.25px 1.25px at 52px 74px, rgba(243, 244, 246, 0.5), transparent),
			radial-gradient(1.25px 1.25px at 168px 192px, rgba(186, 230, 253, 0.36), transparent),
			radial-gradient(1.5px 1.5px at 236px 94px, rgba(245, 158, 11, 0.42), transparent),
			radial-gradient(1px 1px at 118px 248px, rgba(243, 244, 246, 0.35), transparent);
		background-size: 270px 270px;
		opacity: 0.72;
		animation: drift-mid 130s linear infinite;
	}

	.stars-near {
		background-image:
			radial-gradient(1.5px 1.5px at 45px 120px, rgba(243, 244, 246, 0.72), transparent),
			radial-gradient(1.5px 1.5px at 195px 62px, rgba(243, 244, 246, 0.58), transparent),
			radial-gradient(2px 2px at 270px 230px, rgba(245, 158, 11, 0.65), transparent),
			radial-gradient(1.25px 1.25px at 140px 290px, rgba(243, 244, 246, 0.48), transparent);
		background-size: 320px 320px;
		opacity: 0.85;
		animation: drift-near 72s linear infinite;
	}

	.starfield-vignette {
		position: absolute;
		inset: 0;
		background: radial-gradient(circle at center, transparent 45%, rgba(10, 12, 16, 0.72) 100%);
	}

	@keyframes drift-dust {
		from {
			transform: translate3d(-3%, -2%, 0) scale(1);
		}
		to {
			transform: translate3d(4%, 3%, 0) scale(1.06);
		}
	}

	@keyframes drift-far {
		from {
			transform: translate3d(0, 0, 0);
		}
		to {
			transform: translate3d(-220px, 110px, 0);
		}
	}

	@keyframes drift-mid {
		from {
			transform: translate3d(0, 0, 0);
		}
		to {
			transform: translate3d(-270px, 150px, 0);
		}
	}

	@keyframes drift-near {
		from {
			transform: translate3d(0, 0, 0);
		}
		to {
			transform: translate3d(-320px, 190px, 0);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.dust-field,
		.stars {
			animation: none;
		}
	}

	.site-main {
		position: relative;
		z-index: 1;
		flex: 1;
		width: min(var(--max-width, 72rem), 100% - var(--gutter, 2.5rem));
		margin: 0 auto;
		padding-top: 1.5rem;
		background: transparent;
	}
</style>