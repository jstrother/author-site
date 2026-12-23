<script lang="ts">
	import { resolve } from '$app/paths';

	interface Props {
		slug: string;
		title: string;
		src: string;
		width?: number;
		height?: number;
		maxWidth?: string;
		caption?: string;
	}

	let {
		slug,
		title,
		src,
		width = 240,
		height = 360,
		maxWidth = '140px',
		caption = 'View full cover →'
	}: Props = $props();
</script>

<a
	class="cover-thumb"
	style:--thumb-max-width={maxWidth}
	href={resolve('/books/[slug]/cover', { slug })}
	aria-label="View full-size cover art for {title}"
>
	<img src={src} alt="Cover thumbnail for {title}" {width} {height} decoding="async" />
	<span class="thumb-caption">{caption}</span>
</a>

<style>
	.cover-thumb {
		display: block;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-sm);
		overflow: hidden;
		background: var(--color-surface);
		text-decoration: none;
		transition: border-color var(--transition-fast);
	}
	.cover-thumb:hover,
	.cover-thumb:focus-visible {
		border-color: var(--color-border-strong);
	}
	.cover-thumb img {
		display: block;
		width: 100%;
		aspect-ratio: 2 / 3;
		height: auto;
		object-fit: cover;
	}
	.thumb-caption {
		display: block;
		padding: 0.45rem 0.6rem;
		font-size: 0.75rem;
		color: var(--color-accent);
		text-align: center;
		border-top: 1px solid var(--color-border);
	}

	@media (max-width: 640px) {
		.cover-thumb {
			max-width: var(--thumb-max-width, 140px);
		}
	}
</style>