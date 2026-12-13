export interface SiteConfig {
	authorName: string;
	siteTitle: string;
	siteDescription: string;
	siteUrl: string;
	location: string;
	genre: string;
	shortBio: string;
	standardBio: string;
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
		shortBio: `${authorName} is a ${location}-based science fiction author writing a multi-arc saga exploring survival, memory, and rebuilding across fractured worlds.`,
		standardBio: `${authorName} is a science fiction writer based in ${location}. Drawing on a background in history and healthcare systems, he writes character-driven speculative fiction focused on resilience, institutional grit, and the human cost of frontier survival. He is currently drafting the opening novel in his debut science fiction saga.`
	};
}

export const site = createSiteConfig('Minnesota');
