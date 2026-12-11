export type WorkStatus = 'Published' | 'Drafting' | 'Outlining' | 'Planned';
export type WorkFormat = 'Novel' | 'Novella' | 'Short Fiction' | 'Lore Companion';

export interface SagaWork {
	slug: string;
	title: string;
	seriesOrder: string;
	format: WorkFormat;
	status: WorkStatus;
	progress?: number;
	logline: string;
	synopsis: string;
	releaseNote: string;
	buyLinks?: { label: string; url: string }[];
}

export const sagaMetadata = {
	title: 'Untitled Sci-Fi Saga',
	tagline: 'From the long dark toward a hard-won dawn.',
	elevatorPitch:
		'A multi-arc science fiction saga exploring survival, memory, and the slow, stubborn work of rebuilding hope across fractured worlds.'
};

export const works: SagaWork[] = [
	{
		slug: 'book-one',
		title: 'Book One (Working Title)',
		seriesOrder: 'Arc I · Book 1',
		format: 'Novel',
		status: 'Drafting',
		progress: 35,
		logline: 'A placeholder logline introducing your protagonist, the central conflict, and the stakes.',
		synopsis:
			'Swap this out with a two- or three-sentence blurb when you are ready to share the premise of the opening novel.',
		releaseNote: 'First draft underway'
	},
	{
		slug: 'book-two',
		title: 'Book Two (Working Title)',
		seriesOrder: 'Arc I · Book 2',
		format: 'Novel',
		status: 'Outlining',
		logline: 'The consequences of the first book widen the conflict across the system.',
		synopsis:
			'Planned continuation of the opening arc. Details will unlock as Book One moves into revision.',
		releaseNote: 'In structural outline'
	},
	{
		slug: 'world-primer',
		title: 'Field Notes & Timeline Primer',
		seriesOrder: 'Companion · 0.5',
		format: 'Lore Companion',
		status: 'Planned',
		logline: 'Key factions, star charts, and historical turning points leading up to Book One.',
		synopsis:
			'A reader-friendly reference guide designed to accompany the main novels without spoilers.',
		releaseNote: 'Releasing alongside Book One'
	}
];