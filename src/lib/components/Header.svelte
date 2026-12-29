<script lang="ts">
	import { onMount } from 'svelte';
	import { afterNavigate } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { site } from '#lib/data/site.ts';
	import { sagaMetadata } from '#lib/data/works.ts';

	const navItems = [
		{ href: '/', label: 'Home' },
		{ href: '/about', label: 'About' },
		{ href: '/books', label: 'Books & More' },
		{ href: '/logbook', label: 'Logbook' },
		{ href: '/press-kit', label: 'Press Kit' },
		{ href: '/contact', label: 'Contact' }
	] as const;

	let menuOpen = $state(false);
	let menuButtonEl = $state<HTMLButtonElement | null>(null);

	function isActive(href: string): boolean {
		const path = page.url.pathname;
		if (href === '/') return path === '/';
		return path === href || path.startsWith(`${href}/`);
	}

	function closeMenu() {
		menuOpen = false;
	}

	function toggleMenu() {
		menuOpen = !menuOpen;
	}

	afterNavigate(() => {
		menuOpen = false;
	});

	onMount(() => {
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape' && menuOpen) {
				menuOpen = false;
				menuButtonEl?.focus();
			}
		};

		const desktopMq = window.matchMedia('(min-width: 48rem)');
		const onViewportChange = () => {
			if (desktopMq.matches) menuOpen = false;
		};

		window.addEventListener('keydown', onKeyDown);
		desktopMq.addEventListener('change', onViewportChange);

		return () => {
			window.removeEventListener('keydown', onKeyDown);
			desktopMq.removeEventListener('change', onViewportChange);
		};
	});
</script>

<header class="site-header">
	<div class="header-inner">
		<a href={resolve('/')} class="brand">
			<img src="/favicon.svg" alt="" aria-hidden="true" class="brand-logo" width="38" height="38" />
			<span class="brand-text">
				<span class="brand-name">{site.authorName}</span>
				<span class="brand-tag">{sagaMetadata.title}</span>
			</span>
		</a>

		<nav aria-label="Primary navigation" class="nav-desktop">
			<ul class="nav-list">
				{#each navItems as item (item.href)}
					<li>
						<a
							href={resolve(item.href)}
							class="nav-link"
							class:active={isActive(item.href)}
							aria-current={isActive(item.href) ? 'page' : undefined}
						>
							{item.label}
						</a>
					</li>
				{/each}
			</ul>
		</nav>

		<button
			bind:this={menuButtonEl}
			type="button"
			class="hamburger"
			aria-expanded={menuOpen}
			aria-controls="mobile-nav-drawer"
			aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
			onclick={toggleMenu}
		>
			<span class="lines" aria-hidden="true">
				<span class="line"></span>
				<span class="line"></span>
				<span class="line"></span>
			</span>
		</button>
	</div>

	{#if menuOpen}
		<div class="nav-backdrop" onclick={closeMenu} aria-hidden="true"></div>
		<nav id="mobile-nav-drawer" aria-label="Mobile navigation" class="nav-mobile">
			<ul class="nav-mobile-list">
				{#each navItems as item (item.href)}
					<li>
						<a
							href={resolve(item.href)}
							class="nav-link mobile-link"
							class:active={isActive(item.href)}
							aria-current={isActive(item.href) ? 'page' : undefined}
							onclick={closeMenu}
						>
							{item.label}
						</a>
					</li>
				{/each}
			</ul>
		</nav>
	{/if}
</header>

<style>
	.site-header {
		position: sticky;
		top: 0;
		z-index: 10;
		border-bottom: 1px solid var(--color-border, var(--border, #262b36));
		background: rgba(21, 24, 31, 0.85);
		backdrop-filter: blur(8px);
	}

	.header-inner {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: center;
		gap: 1rem 1.5rem;
		width: min(72rem, 100% - 2.5rem);
		margin: 0 auto;
		padding: 0.95rem 0;
	}

	.brand {
		display: flex;
		flex-direction: row;
		align-items: center;
		gap: 0.7rem;
		color: var(--color-text, var(--text, #f3f4f6));
		text-decoration: none;
	}

	.brand-logo {
		flex: 0 0 auto;
		width: 2.375rem;
		height: 2.375rem;
		border-radius: var(--radius-sm, 6px);
		display: block;
	}

	.brand-text {
		display: flex;
		flex-direction: column;
		gap: 0.1rem;
	}

	.brand-name {
		font-weight: 700;
		font-size: 1.125rem;
		letter-spacing: 0.01em;
		line-height: 1.2;
	}

	.brand-tag {
		font-size: 0.72rem;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: var(--color-accent, var(--accent, #f59e0b));
	}

	.nav-list {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.25rem 0.5rem;
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.nav-link {
		display: inline-block;
		padding: 0.35rem 0.65rem;
		border-radius: var(--radius-sm, 6px);
		color: var(--color-text-muted, var(--text-muted, #9ca3af));
		text-decoration: none;
		font-size: 0.925rem;
		transition:
			color var(--transition-fast, 0.15s ease),
			background-color var(--transition-fast, 0.15s ease);
	}

	.nav-link:hover {
		color: var(--color-text, var(--text, #f3f4f6));
		background-color: var(--color-accent-soft, rgba(245, 158, 11, 0.12));
	}

	.nav-link.active {
		color: var(--color-accent, var(--accent, #f59e0b));
		background-color: var(--color-accent-soft, rgba(245, 158, 11, 0.14));
		font-weight: 600;
	}

	.hamburger {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 2.75rem;
		height: 2.75rem;
		padding: 0;
		border: 1px solid var(--color-border, var(--border, #262b36));
		border-radius: var(--radius-sm, 6px);
		background: var(--color-surface-elevated, var(--surface, #1c2331));
		color: var(--color-text, var(--text, #f3f4f6));
		cursor: pointer;
	}

	.hamburger:hover,
	.hamburger:focus-visible {
		border-color: var(--color-border-strong, rgba(229, 169, 60, 0.35));
	}

	.lines {
		display: grid;
		gap: 4px;
		width: 1.15rem;
	}

	.line {
		display: block;
		height: 2px;
		width: 100%;
		border-radius: 999px;
		background: currentColor;
		transform-origin: center;
		transition:
			transform var(--transition-fast, 0.15s ease),
			opacity var(--transition-fast, 0.15s ease);
	}

	.hamburger[aria-expanded='true'] .line:nth-child(1) {
		transform: translateY(6px) rotate(45deg);
	}

	.hamburger[aria-expanded='true'] .line:nth-child(2) {
		opacity: 0;
	}

	.hamburger[aria-expanded='true'] .line:nth-child(3) {
		transform: translateY(-6px) rotate(-45deg);
	}

	.nav-backdrop {
		position: fixed;
		inset: 0;
		z-index: 8;
		background: rgba(12, 15, 20, 0.65);
	}

	.nav-mobile {
		position: relative;
		z-index: 11;
		background: var(--color-surface, #141923);
		border-top: 1px solid var(--color-border, var(--border, #262b36));
	}

	.nav-mobile-list {
		list-style: none;
		margin: 0;
		padding: 0.5rem 0 0.85rem;
		width: min(72rem, 100% - 2.5rem);
		margin-inline: auto;
		display: grid;
	}

	.mobile-link {
		display: block;
		padding: 0.7rem 0.75rem;
	}

	.nav-desktop {
		display: none;
	}

	@media (min-width: 48rem) {
		.hamburger,
		.nav-mobile,
		.nav-backdrop {
			display: none;
		}

		.nav-desktop {
			display: block;
		}
	}
</style>