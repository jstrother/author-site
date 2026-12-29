<script lang="ts">
	import { resolve } from '$app/paths';
	import { site } from '#lib/data/site.ts';

	const year = new Date().getFullYear();
</script>

<footer class="site-footer">
	<div class="footer-inner">
		<p class="copyright">© {year} {site.authorName}. All rights reserved.</p>

		<ul class="footer-links">
			<li><a href={resolve('/rss.xml')}>RSS</a></li>
			<li>
				<a href="https://substack.com/@jimstrother" rel="external me noopener noreferrer" target="_blank">
					Substack
				</a>
			</li>
			<li>
				<a href="https://bsky.app/profile/jimstrother.bsky.social" rel="external me noopener noreferrer" target="_blank">
					Blue Sky
				</a>
			</li>
		</ul>
	</div>
</footer>

<style>
	.site-footer {
		margin-top: 5rem;
		border-top: 1px solid var(--color-border, var(--border, #262b36));
		background-color: rgba(22, 25, 32, 0.88);
		backdrop-filter: blur(8px);
	}

	.footer-inner {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		width: min(72rem, 100% - 2.5rem);
		margin: 0 auto;
		padding-block: 1.75rem;
		font-size: 0.875rem;
		color: var(--color-text-muted, var(--text-muted, #9ca3af));
	}

	.copyright {
		margin: 0;
	}

	.footer-links {
		display: flex;
		flex-wrap: wrap;
		gap: 1.25rem;
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.footer-links a {
		color: var(--color-text-muted, var(--text-muted, #9ca3af));
		text-decoration: none;
		transition: color var(--transition-fast, 0.15s ease);
	}

	.footer-links a:hover {
		color: var(--color-accent, var(--accent, #f59e0b));
		text-decoration: underline;
	}
</style>