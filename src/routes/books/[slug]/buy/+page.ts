import { error } from '@sveltejs/kit';
import { works, type SagaWork } from '#lib/data/works.ts';
import type { EntryGenerator, PageLoad } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => {
	return works
		.filter((work) => work.readyForSale && work.buyLinks && work.buyLinks.length > 0)
		.map((work) => ({ slug: work.slug }));
};

export const load: PageLoad = ({ params }): { work: SagaWork } => {
	const work = works.find((item) => item.slug === params.slug);

	if (!work || !work.readyForSale || !work.buyLinks?.length) {
		error(404, 'Purchase options are not available for this title yet.');
	}

	return { work };
};