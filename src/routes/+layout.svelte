<script lang="ts">
	import type { Snippet } from 'svelte';
	import '../app.css';
	import Header from '#lib/components/Header.svelte';
	import Footer from '#lib/components/Footer.svelte';

	let { children }: { children: Snippet } = $props();
</script>

<div class="app-shell">
	<Header />
	<main class="container main-content">
		{@render children()}
	</main>
	<Footer />
</div>

<style>
	.app-shell {
		display: flex;
		flex-direction: column;
		min-height: 100dvh;
	}

	.main-content {
		flex: 1;
		padding-block: clamp(2rem, 5vw, 3.5rem);
	}
</style>
