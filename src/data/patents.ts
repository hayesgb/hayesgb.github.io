// Patents, grouped by field. Used by the landing page and /patents/.
// Related grants in one family share an entry with several numbers.

export interface Patent {
	title: string;
	numbers: { id: string; href: string }[];
	/** Short public note, e.g. the product a patent shipped in. */
	note?: string;
}

export interface PatentGroup {
	field: string;
	patents: Patent[];
}

const g = (id: string) => ({ id, href: `https://patents.google.com/patent/${id.replace(/\s/g, '')}/en` });

export const PATENT_GROUPS: PatentGroup[] = [
	{
		field: 'Machine learning & AI',
		patents: [
			{
				title: 'Reducing illnesses and infections caused by ineffective cleaning by tracking and controlling cleaning efficacy',
				numbers: [g('US 11430321 B2'), g('US 11804124 B2')],
			},
			{ title: 'Food safety risk and sanitation compliance tracking', numbers: [g('US 12008504 B2')] },
			{
				title: 'Hygiene management for reducing illnesses and infections caused by ineffective hygiene practices',
				numbers: [g('US 11308788 B2')],
				note: 'Commercialized as Ecolab Patient Room Program Pro.',
			},
		],
	},
	{
		field: 'Coatings',
		patents: [
			{
				title: 'High-reflectivity polyester coating',
				numbers: [g('US 7393591 B2'), g('US 7244506 B2'), g('US 6974631 B2')],
			},
			{ title: 'Damage-tolerant coating', numbers: [g('US 11884833 B2')] },
			{ title: 'Silicone-modified polyester coating', numbers: [g('US 11104762 B2')] },
			{ title: 'Polyester coating composition', numbers: [g('US 9187673 B2')] },
			{ title: 'Crosslinkable imide polyester coating', numbers: [g('US 8758888 B2')] },
			{ title: 'Composition and methods for wood concrete board', numbers: [g('US 20180312446 A1')] },
		],
	},
	{
		field: 'Energy & HVAC',
		patents: [
			{
				title: 'Offsetting power used by air conditioning systems',
				note: 'Carrier and Viessmann, jointly assigned.',
				numbers: [g('US 20260066683 A1')],
			},
		],
	},
	{
		field: 'Polymers',
		patents: [{ title: 'Production of polymers from waste cooking oil', numbers: [g('US 8895689 B2')] }],
	},
];

const all = (groups: PatentGroup[]) => groups.flatMap((g) => g.patents.flatMap((p) => p.numbers));
/** Published applications end in A1/A2; everything else is a grant. */
export const isApplication = (id: string) => /A\d$/.test(id);

export const countPatents = (groups: PatentGroup[]) => all(groups).length;
export const countGranted = (groups: PatentGroup[]) => all(groups).filter((n) => !isApplication(n.id)).length;
export const countApplications = (groups: PatentGroup[]) => all(groups).filter((n) => isApplication(n.id)).length;
