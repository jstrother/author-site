import { error } from '@sveltejs/kit';
import { works, type SagaWork } from '#lib/data/works.ts';
import type { EntryGenerator, PageLoad } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => {
	return works
		.filter((work) => Boolean(work.coverImage))
		.map((work) => ({ slug: work.slug }));
};

export const load: PageLoad = ({ params }): { work: SagaWork & { coverImage: string } } => {
	const work = works.find((item) => item.slug === params.slug);

	if (!work || !work.coverImage) {
		error(404, `Cover art is not available for "${params.slug}".`);
	}

	return {
		work: { ...work, coverImage: work.coverImage }
	};
};