<script lang="ts">
	interface Props {
		label: string;
		progress: number;
		variant?: 'inline' | 'panel';
		ariaLabel?: string;
	}

	let { label, progress, variant = 'inline', ariaLabel }: Props = $props();

	const clamped = $derived(Math.max(0, Math.min(100, progress)));
</script>

<div
	class="progress-wrap"
	class:is-panel={variant === 'panel'}
	role="progressbar"
	aria-label={ariaLabel ?? label}
	aria-valuemin={0}
	aria-valuemax={100}
	aria-valuenow={clamped}
>
	<div class="progress-labels">
		<span>{label}</span>
		<span>{clamped}%</span>
	</div>
	<div class="progress-track">
		<div class="progress-fill" style="width: {clamped}%"></div>
	</div>
</div>

<style>
	.progress-wrap {
		margin-bottom: 1.25rem;
	}
	.progress-wrap.is-panel {
		padding: 1.25rem 1.5rem;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-sm);
		background: var(--color-surface);
		margin-bottom: 0;
	}
	.progress-labels {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		font-size: 0.85rem;
		color: var(--color-text-muted);
		margin-bottom: 0.45rem;
	}
	:global(.site-main) .progress-labels {
		justify-content: space-between;
	}
	.progress-track {
		height: 6px;
		border-radius: 999px;
		background: var(--color-surface-elevated);
		overflow: hidden;
	}
	.progress-fill {
		height: 100%;
		background: var(--color-accent);
	}
</style>