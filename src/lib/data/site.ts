import { sagaMetadata } from './works.ts';

export interface SiteConfig {
	authorName: string;
	siteTitle: string;
	siteDescription: string;
	siteUrl: string;
	location: string;
	genre: string;
	shortBio: string;
	standardBio: string;
  authorPhoto?: string;
  substackUrl?: string;
  blueSkyUrl?: string;
}

export function createSiteConfig(location: string): SiteConfig {
	const authorName = 'Jim Strother';
	const genre = 'Science Fiction';

	return {
		authorName,
		siteTitle: `${authorName} — Science Fiction Author`,
		siteDescription: 'Updates, world-building notes, and progress on the science fiction saga.',
		siteUrl: 'https://www.jimstrother.com',
		location,
		genre,
		shortBio: `${authorName} is a ${location}-based science fiction author writing ${sagaMetadata.title}—a multi-arc saga exploring friendship and betrayal, helplessness and hope.`,
		standardBio: `${authorName} is a science fiction writer based in ${location}. Drawing on a background in history, he writes character-driven speculative fiction focused on friendship and betrayal, helplessness and hope. He is currently drafting the opening novel in his debut science fiction saga, ${sagaMetadata.title}.`
	};
}

export const site = createSiteConfig('Minnesota');
