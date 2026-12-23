import type { SagaWork } from '#lib/data/works.ts';

export function isVisibleOnRoadmap(work: SagaWork): boolean {
	if (work.kind === 'collection') {
		return Boolean(work.anthologized);
	}
	if (work.kind === 'standalone') {
		return work.availableIndividually !== false;
	}
	return true;
}