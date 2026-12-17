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
	title: 'A Tale of Two Worlds',
	tagline: 'From the long dark toward a hard-won dawn.',
	elevatorPitch:
		'A multi-arc science fiction saga exploring themes of friendship and betrayal, helpless and hope.'
};

export const works: SagaWork[] = [
	{
		slug: 'reprisal',
		title: 'Reprisal (Working Title)',
		seriesOrder: `The Fourth Tale · Humanity's Gambit · Book 1`,
		format: 'Novel',
		status: 'Drafting',
		progress: 15,
		logline: `What would you do if your family's name was ruined?`,
		synopsis:
			`After her father's execution for treason, Salya Wren launches a raid on humanity's enemy, the Commonwealth, in a desparate bid to restore her family's honor.`,
		releaseNote: 'First draft underway'
	},
	{
		slug: 'deception',
		title: 'Deception (Working Title)',
		seriesOrder: `The Fourth Tale · Humanity's Gambit · Book 2`,
		format: 'Novel',
		status: 'Outlining',
    progress: 0,
		logline: `Can't give out spoilers for the first book!`,
		synopsis:
			'Planned continuation of the opening arc. Details will unlock as Book One gets released.',
		releaseNote: 'In structural outline'
	},
	{
		slug: 'breakout',
		title: 'Breakout (Working Title)',
		seriesOrder: `The Fourth Tale · Humanity's Gambit · Book 3`,
		format: 'Novel',
		status: 'Planned',
    progress: 0,
		logline: 'The idea is there, and a general outline is jotted down.',
		synopsis:
			'Staying mum for now...',
		releaseNote: 'Planned'
	}
];