// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import remarkToc from 'remark-toc';
import rehypeSlug from 'rehype-slug';
import remarkSmartyPants from 'remark-smartypants';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://gregoryhayes.us',
	integrations: [mdx(), sitemap()],
	markdown: {
		// Astro ships Shiki for syntax highlighting (replaces Pelican's codehilite).
		remarkPlugins: [
			// TOC generated where a "## Table of Contents" heading appears.
			[remarkToc, { tight: true }],
			// Smart quotes/typography — replaces Pelican's `smarty` extension.
			remarkSmartyPants,
		],
		rehypePlugins: [
			// Add `id` anchors to headings — replaces Pelican's `toc` permalink.
			rehypeSlug,
		],
	},
	fonts: [
		{
			// UI, headings, landing page.
			provider: fontProviders.google(),
			name: 'Inter',
			cssVariable: '--font-sans',
			weights: [400, 500, 600, 700],
			styles: ['normal'],
			fallbacks: ['system-ui', 'sans-serif'],
		},
		{
			// Long-form reading: article titles and body.
			provider: fontProviders.google(),
			name: 'Source Serif 4',
			cssVariable: '--font-serif',
			weights: [400, 600],
			styles: ['normal', 'italic'],
			fallbacks: ['Georgia', 'serif'],
		},
	],
});
