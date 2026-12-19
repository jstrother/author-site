export type WorkStatus = 'Published' | 'Drafting' | 'Outlining' | 'Planned';
export type WorkFormat = 'Novel' | 'Novella' | 'Short Fiction' | 'Lore Companion';

export interface BuyLink {
  label: string;
  format: 'Direct Digital' | 'Kindle & Print' | 'Nook & Print' | 'Audiobook';
  url: string;
  note?: string;
}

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
  coverImage?: string;
  readyForSale?: boolean;
	buyLinks?: BuyLink[];
}

export const sagaMetadata = {
	title: 'A Tale of Two Worlds',
	tagline: 'From the long dark toward a hard-won dawn.',
	elevatorPitch:
		'A multi-arc science fiction saga exploring themes of friendship and betrayal, helplessness and hope.'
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
			`After her father's wrongful execution for treason, Salya Wren launches a raid on humanity's enemy, the Commonwealth, in a desperate bid to restore her family's honor.`,
		releaseNote: 'First draft underway',
    readyForSale: false,
    buyLinks: []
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
			'Details will unlock after Book One gets released.',
		releaseNote: 'In structural outline',
    readyForSale: false,
    buyLinks: []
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
		releaseNote: 'Planned',
    readyForSale: false,
    buyLinks: []
	}
];