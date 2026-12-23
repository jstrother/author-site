<script lang="ts">
	import type { WorkStatus } from '#lib/data/works.ts';

	interface Props {
		status: WorkStatus;
	}

	let { status }: Props = $props();
</script>

<span class="status status-{status.toLowerCase()}">{status}</span>

<style>
	.status {
		display: inline-flex;
		align-items: center;
		font-size: 0.75rem;
		font-weight: 600;
		line-height: 1;
		padding: 0.28rem 0.65rem;
		border-radius: 999px;
		border: 1px solid transparent;
		white-space: nowrap;
	}

	/* Quiet / distant */
	.status-planned {
		background: var(--color-surface-elevated);
		border-color: var(--color-border);
		color: var(--color-text-muted);
	}

	/* Structural prep — leans into --color-secondary (#6886a6) with a lighter tint for legibility */
	.status-outlining {
		background: rgba(104, 134, 166, 0.16);
		border-color: rgba(104, 134, 166, 0.38);
		color: #a8c0d8;
	}

	/* Active work in progress */
	.status-drafting {
		background: var(--color-accent-soft);
		border-color: var(--color-border-strong);
		color: var(--color-accent);
	}

	/* Complete / live */
	.status-published {
		background: var(--color-accent);
		border-color: var(--color-accent-hover);
		color: var(--color-bg);
	}
</style>