import type { SagaWork } from '#lib/data/works.ts';

const KIND_ORDER: Record<SagaWork['kind'], number> = {
	novel: 0,
	standalone: 1,
	collection: 2
};

export function sortWorks(items: SagaWork[]): SagaWork[] {
	return [...items].sort((a, b) => {
		if (a.kind !== b.kind) {
			return KIND_ORDER[a.kind] - KIND_ORDER[b.kind];
		}
		const verseDiff = (a.verse ?? 99) - (b.verse ?? 99);
		if (verseDiff !== 0) return verseDiff;

		return (a.bookNumber ?? 0) - (b.bookNumber ?? 0);
	});
}