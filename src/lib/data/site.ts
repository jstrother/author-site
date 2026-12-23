import { sagaMetadata } from './works.ts';
import authorPhoto from '#lib/assets/author.jpg';
import { lowerFirst } from '#lib/utils/functions/lowerFirst.ts';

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

export function createSiteConfig(): SiteConfig {
	const authorName = 'Jim Strother';
	const genre = 'Science Fiction';
  const location = 'Minnesota';

	return {
		authorName,
    authorPhoto,
		siteTitle: `${authorName} — Science Fiction Author`,
		siteDescription: 'Updates, world-building notes, and progress on the science fiction saga.',
		siteUrl: 'https://www.jimstrother.com',
		location,
		genre,
		shortBio: `${authorName} is a ${location}-based science fiction author writing ${sagaMetadata.title}—${lowerFirst(sagaMetadata.elevatorPitch)}.`,
		standardBio: `${authorName} is a science fiction writer based in ${location}. Drawing on a background in history, he writes character-driven speculative fiction focused on ${sagaMetadata.themes}. He is currently drafting the opening novel in his debut science fiction saga, ${sagaMetadata.title}.`
	};
}

export const site = createSiteConfig();
