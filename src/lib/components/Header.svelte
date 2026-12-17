<script lang="ts">
  import { site } from '#lib/data/site.ts';
  import { sagaMetadata } from  '#lib/data/works.ts';
	import { page } from '$app/state';
  import { resolve } from '$app/paths';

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
	<div class="container header-inner">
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
		z-index: 20;
		backdrop-filter: blur(12px);
		background-color: rgba(12, 15, 20, 0.84);
		border-bottom: 1px solid var(--color-border);
	}

	.header-inner {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding-block: 1rem;
	}

	.brand {
		display: flex;
		align-items: baseline;
		gap: 0.65rem;
		color: var(--color-text);
	}

	.brand-name {
		font-weight: 700;
		font-size: 1.15rem;
		letter-spacing: 0.01em;
	}

	.brand-tag {
		font-size: 0.75rem;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: var(--color-accent);
	}

	.nav-list {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.25rem 0.75rem;
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.nav-link {
		display: inline-block;
		padding: 0.35rem 0.6rem;
		border-radius: var(--radius-sm);
		color: var(--color-text-muted);
		font-size: 0.925rem;
		transition:
			color var(--transition-fast),
			background-color var(--transition-fast);
	}

	.nav-link:hover,
	.nav-link.active {
		color: var(--color-text);
		background-color: var(--color-accent-soft);
	}

	.nav-link.active {
		color: var(--color-accent);
		font-weight: 600;
	}
</style>