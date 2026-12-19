import { error } from '@sveltejs/kit';
import { works } from '#lib/data/works.ts';
import type { EntryGenerator, PageLoad } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => {
	return works.map((work) => ({ slug: work.slug }));
};

export const load: PageLoad = ({ params }) => {
	const work = works.find((item) => item.slug === params.slug);

	if (!work) {
		error(404, `Book "${params.slug}" not found.`);
	}

	return { work };
};