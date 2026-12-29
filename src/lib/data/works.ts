export type WorkStatus = 'Published' | 'Drafting' | 'Outlining' | 'Planned';
export type WorkFormat = 'Novel' | 'Novella' | 'Short Fiction' | 'Lore Companion';
export type BuyLinkFormat = 'Direct Digital' | 'Kindle & Print' | 'Nook & Print' | 'Audiobook';

export type SagaCantoId = 'canto-1' | 'canto-2' | 'canto-3';
export type WorkKind = 'novel' | 'standalone' | 'collection';
export type StoryPlacement = 'Prelude' | 'Interlude' | 'Echo' | 'Coda';

export type StoreKey = 'payhip' | 'amazon' | 'barnesNoble';

export interface StoreIds {
	payhip?: string;
	amazon?: string;
	barnesNoble?: string;
}

export interface BuyLink {
	label: string;
	format: BuyLinkFormat;
	url: string;
	note?: string;
}

export interface SagaCantoMeta {
	id: SagaCantoId;
	label: string;
	title: string;
	verses: readonly [number, number, number];
}

export const SAGA_CANTOS: Record<SagaCantoId, SagaCantoMeta> = {
	'canto-1': {
		id: 'canto-1',
		label: 'First Canto',
		title: 'Echoes of Betrayal',
		verses: [1, 2, 3]
	},
	'canto-2': {
		id: 'canto-2',
		label: 'Second Canto',
		title: 'Songs of the Lost',
		verses: [4, 5, 6]
	},
	'canto-3': {
		id: 'canto-3',
		label: 'Third Canto',
		title: 'Whispers of Redemption',
		verses: [7, 8, 9]
	}
};

export const SAGA_CANTO_ORDER: SagaCantoId[] = ['canto-1', 'canto-2', 'canto-3'];

const VERSE_ORDINALS: Record<number, string> = {
	1: 'First',
	2: 'Second',
	3: 'Third',
	4: 'Fourth',
	5: 'Fifth',
	6: 'Sixth',
	7: 'Seventh',
	8: 'Eighth',
	9: 'Ninth'
};

export interface SagaWork {
	slug: string;
	title: string;
	canto: SagaCantoId;
	kind: WorkKind;
	verse?: number;
	verseTitle?: string;
	bookNumber?: 1 | 2 | 3;
	placement?: StoryPlacement;
	collectedIn?: string; // slug of the target anthology
	availableIndividually?: boolean; // set false once retired into an anthology
	anthologized?: boolean; // on collections: true when ready to show on /books
	seriesOrder: string;
	format: WorkFormat;
	status: WorkStatus;
	progress?: number | 'n/a';
	logline: string;
	synopsis: string;
	releaseNote: string;
	coverImage?: string;
	readyForSale?: boolean;
	storeIds?: StoreIds;
}

export function formatSeriesOrder(
	work: Pick<SagaWork, 'canto' | 'kind' | 'verse' | 'verseTitle' | 'bookNumber' | 'placement'>
): string {
	const cantoMeta = SAGA_CANTOS[work.canto];

	if (work.kind === 'collection') {
		return `${cantoMeta.label} · ${cantoMeta.title} · Interludes`;
	}

	if (work.kind === 'standalone') {
		return [cantoMeta.label, cantoMeta.title, work.placement ?? 'Interlude'].join(' · ');
	}

	const verseLabel = work.verse ? `The ${VERSE_ORDINALS[work.verse]} Verse` : 'Verse';
	const parts = [
		verseLabel,
		work.verseTitle,
		work.bookNumber ? `Book ${work.bookNumber}` : undefined
	].filter(Boolean);

	return parts.join(' · ');
}

const STORE_ORDER: StoreKey[] = ['payhip', 'amazon', 'barnesNoble'];

const STORE_CONFIG: Record<
	StoreKey,
	{ label: string; format: BuyLinkFormat; buildUrl: (id: string) => string }
> = {
	payhip: {
		label: 'Buy Direct on Payhip',
		format: 'Direct Digital',
		buildUrl: (id) => `https://payhip.com/b/${encodeURIComponent(id)}`
	},
	amazon: {
		label: 'View on Amazon',
		format: 'Kindle & Print',
		buildUrl: (id) => `https://www.amazon.com/dp/${encodeURIComponent(id)}`
	},
	barnesNoble: {
		label: 'View on Barnes & Noble',
		format: 'Nook & Print',
		buildUrl: (id) => `https://www.barnesandnoble.com/s/${encodeURIComponent(id)}`
	}
};

export function getBuyLinks(work: Pick<SagaWork, 'readyForSale' | 'storeIds'>): BuyLink[] {
	if (work.readyForSale === false || !work.storeIds) {
		return [];
	}

	const links: BuyLink[] = [];

	for (const key of STORE_ORDER) {
		const id = work.storeIds[key]?.trim();
		if (!id) continue;

		const config = STORE_CONFIG[key];
		links.push({
			label: config.label,
			format: config.format,
			url: config.buildUrl(id)
		});
	}

	return links;
}

const themes = 'themes of betrayal and redemption';

export const sagaMetadata = {
	title: 'Refrains of Dust and Stars',
	tagline: 'Through the long dark toward a hard-won dawn.',
	themes,
	elevatorPitch: `A multi-generational saga exploring ${themes}. Even in the darkest moment, there's still a spark of hope.`
};

const reprisalBase = {
	canto: 'canto-2' as const,
	kind: 'novel' as const,
	verse: 4,
	verseTitle: "Humanity's Gambit",
	bookNumber: 1 as const
};

const deceptionBase = {
	canto: 'canto-2' as const,
	kind: 'novel' as const,
	verse: 4,
	verseTitle: "Humanity's Gambit",
	bookNumber: 2 as const
};

const breakoutBase = {
	canto: 'canto-2' as const,
	kind: 'novel' as const,
	verse: 4,
	verseTitle: "Humanity's Gambit",
	bookNumber: 3 as const
};

const cantoTwoInterludesBase = {
	canto: 'canto-2' as const,
	kind: 'collection' as const
};

export const works: SagaWork[] = [
	{
		slug: 'reprisal',
		title: 'Reprisal (Working Title)',
		...reprisalBase,
		seriesOrder: formatSeriesOrder(reprisalBase),
		format: 'Novel',
		status: 'Outlining',
		progress: 15,
		logline: `What would you do if your family's name was ruined?`,
		synopsis: `After her father's wrongful execution for treason, Salya Wren launches a raid on humanity's enemy, the Commonwealth, in a desperate bid to restore her family's honor.`,
		releaseNote: 'Outline in progress',
		readyForSale: false,
		storeIds: {}
	},
	{
		slug: 'deception',
		title: 'Deception (Working Title)',
		...deceptionBase,
		seriesOrder: formatSeriesOrder(deceptionBase),
		format: 'Novel',
		status: 'Planned',
		progress: 'n/a',
		logline: `Can't give out spoilers for the first book!`,
		synopsis: 'Details will unlock after Book One gets released.',
		releaseNote: 'Planned',
		readyForSale: false,
		storeIds: {}
	},
	{
		slug: 'breakout',
		title: 'Breakout (Working Title)',
		...breakoutBase,
		seriesOrder: formatSeriesOrder(breakoutBase),
		format: 'Novel',
		status: 'Planned',
		progress: 'n/a',
		logline: 'The idea is there, and a general outline is jotted down.',
		synopsis: 'Staying mum for now...',
		releaseNote: 'Planned',
		readyForSale: false,
		storeIds: {}
	},
	{
		slug: 'interludes-songs-of-the-lost',
		title: 'Interludes: Songs of the Lost',
		...cantoTwoInterludesBase,
		seriesOrder: formatSeriesOrder(cantoTwoInterludesBase),
		format: 'Lore Companion',
		status: 'Planned',
		progress: 'n/a',
		anthologized: false, // hidden on /books until flipped to true
		logline: 'Short stories and novellas bridging Verses 4 through 6.',
		synopsis: 'Collected companion fiction set during the Second Canto of the saga.',
		releaseNote: 'Planned',
		readyForSale: false,
		storeIds: {}
	}
];