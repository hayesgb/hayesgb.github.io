// Career timeline shown on the landing page, newest first within each era.
// Each entry gets a line icon for the kind of work (see TimelineIcon.astro); no company logos.

import type { TimelineIconName } from '../components/TimelineIcon.astro';

export interface CareerEntry {
	dates: string;
	title: string;
	summary?: string;
	icon: TimelineIconName;
	/** Marks the move from coatings into data science. */
	pivot?: boolean;
	/** Successive roles at the same employer, newest first. */
	roles?: CareerRole[];
}

export interface CareerRole {
	dates: string;
	title: string;
	summary?: string;
}

export interface CareerEra {
	label: string;
	span: string;
	current?: boolean;
	entries: CareerEntry[];
}

export const CAREER: CareerEra[] = [
	{
		label: 'Data, AI & engineering leadership',
		span: '2017 – now',
		current: true,
		entries: [
			{
				dates: 'Apr 2023 – now',
				icon: 'bolt',
				title: 'Carrier Energy · Data & AI Lead (Associate Director, Data Science Strategy & Architecture)',
				summary:
					'Founded and lead the data and AI function for Carrier Energy, an internal startup that turns residential HVAC into dispatchable grid capacity. Carrier’s technical counterpart to Google Cloud; the work contributed to the Carrier–Google partnership announced in March 2025. Carrier is the launch partner for battery-enabled heat pumps in PG&E’s SHARE virtual power plant.',
			},
			{
				dates: 'Jan 2022 – Feb 2023',
				icon: 'cluster',
				title: 'Coiled · Senior Director of Engineering',
				summary:
					'Led global engineering for the company behind Dask, including the open-source project’s core maintainers, growing the team from 15 to 30. Defined the commercial product, a version-pinned runtime with an open benchmark suite, as enterprise revenue grew 4.7×.',
			},
			{
				dates: 'Apr 2017 – Jan 2022',
				icon: 'network',
				title: 'Ecolab · Data Science Director, Enterprise Advanced Analytics',
				summary:
					'On the founding leadership team that grew the AI/ML Center of Excellence from zero to 50, and owner of the MLOps platform that cut time to production from 24 months to under 12. First-named inventor on the hygiene-sensing patent behind Patient Room Program Pro. Created adlfs, the Azure storage filesystem used by pandas, Dask, Xarray and Zarr.',
			},
		],
	},
	{
		label: 'Coatings & chemistry',
		span: '1990 – 2017',
		entries: [
			{
				dates: 'Oct 1996 – Mar 2017',
				icon: 'flask-chart',
				title: 'Valspar (formerly Lilly Industries)',
				pivot: true,
				roles: [
					{
						dates: '2014 – 2017',
						title: 'Global Technical Director / Principal Scientist',
						summary:
							'The pivot: led an enterprise R&D innovation team and established machine learning inside a coatings company. Its color-match models for metallic and pearlescent finishes save an estimated $3M+ a year. President’s Award for Innovation Leadership, 2014.',
					},
					{
						dates: '1996 – 2013',
						title: 'Chemist to Global Technical Manager, Coil Coatings',
						summary:
							'From bench chemist to global technical owner of coil coatings, including the WeatherXL polymer redesign that let the product be made, and sold, worldwide.',
					},
				],
			},
			{
				dates: '1994 – 1996',
				icon: 'degree',
				title: 'M.S., Chemistry · University of Pittsburgh',
			},
			{
				dates: '1990 – 1994',
				icon: 'degree',
				title: 'B.S., Chemistry · Western Kentucky University',
			},
		],
	},
];
