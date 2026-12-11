<script lang="ts">
  import { resolve } from '$app/paths';

	const year = new Date().getFullYear();
</script>

<footer class="site-footer">
	<div class="container footer-inner">
		<p class="copyright">© {year} Jim Strother. All rights reserved.</p>

		<ul class="footer-links">
			<li><a href={resolve("/rss.xml")}>RSS</a></li>
			<li><a href="https://substack.com" rel="me">Substack</a></li>
			<li><a href="https://bsky.app" rel="me">Blue Sky</a></li>
		</ul>
	</div>
</footer>

<style>
	.site-footer {
		margin-top: 5rem;
		border-top: 1px solid var(--color-border);
		background-color: var(--color-surface);
	}

	.footer-inner {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding-block: 1.75rem;
		font-size: 0.875rem;
		color: var(--color-text-muted);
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
</style>