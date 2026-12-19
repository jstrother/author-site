<script lang="ts">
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

	function isActive(href: string): boolean {
		const path = page.url.pathname;
		if (href === '/') return path === '/';
		return path === href || path.startsWith(`${href}/`);
	}
</script>

<header class="site-header">
	<div class="header-inner">
		<a href={resolve('/')} class="brand">
			<span class="brand-name">{site.authorName}</span>
			<span class="brand-tag">{sagaMetadata.title}</span>
		</a>

		<nav aria-label="Primary navigation">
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
	</div>
</header>

<style>
	.site-header {
		position: sticky;
		top: 0;
		z-index: 10;
		border-bottom: 1px solid var(--color-border, var(--border, #262b36));
		background: rgba(15, 17, 21, 0.85);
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
		flex-direction: column;
		gap: 0.1rem;
		color: var(--color-text, var(--text, #f3f4f6));
		text-decoration: none;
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
</style>