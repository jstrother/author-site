import { error } from '@sveltejs/kit';
import { getAllTags, getPostsByTagSlug } from '#lib/utils/posts.ts';
import type { EntryGenerator, PageLoad } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => {
	return getAllTags().map((tag) => ({ tag: tag.slug }));
};

export const load: PageLoad = ({ params }) => {
	const tagMeta = getAllTags().find((t) => t.slug === params.tag);
	const posts = getPostsByTagSlug(params.tag);

	if (!tagMeta || posts.length === 0) {
		error(404, 'Tag not found');
	}

	return {
		tag: tagMeta.label,
		slug: tagMeta.slug,
		posts
	};
};