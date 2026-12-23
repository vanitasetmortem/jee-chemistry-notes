// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
// Register mhchem (\ce{...}, \pu{...}) on KaTeX singleton before build-time rendering.
import 'katex/contrib/mhchem';

const SITE = process.env.SITE_URL || 'https://YOUR_GITHUB_USERNAME.github.io';
const BASE = process.env.BASE_PATH || '/jee-chemistry-notes';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'always',
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [
      [
        rehypeKatex,
        {
          strict: 'warn',
          trust: false,
        },
      ],
    ],
  },
  integrations: [
    starlight({
      title: 'JEE Chemistry Notes',
      description:
        'Complete original JEE Main 2027 Chemistry notes across all 25 chapters (1,721 items), with KaTeX + mhchem, traps, and 31 verified diagrams.',
      customCss: [
        'katex/dist/katex.min.css',
        './src/styles/custom.css',
      ],
      sidebar: [
        {
          label: 'Start Here',
          items: [{ label: 'Home', slug: 'index' }],
        },
        {
          label: 'Physical Chemistry (Ch 01–11)',
          items: [
            { label: '01 · Some Basic Concepts', slug: 'chapters/01-some-basic-concepts' },
            { label: '02 · Structure of Atom', slug: 'chapters/02-structure-of-atom' },
            { label: '03 · Periodicity', slug: 'chapters/03-periodicity' },
            { label: '04 · Chemical Bonding', slug: 'chapters/04-chemical-bonding' },
            { label: '05 · Thermodynamics', slug: 'chapters/05-thermodynamics' },
            { label: '06 · Chemical Equilibrium', slug: 'chapters/06-chemical-equilibrium' },
            { label: '07 · Ionic Equilibrium', slug: 'chapters/07-ionic-equilibrium' },
            { label: '08 · Redox Reactions', slug: 'chapters/08-redox-reactions' },
            { label: '09 · Solutions', slug: 'chapters/09-solutions' },
            { label: '10 · Electrochemistry', slug: 'chapters/10-electrochemistry' },
            { label: '11 · Chemical Kinetics', slug: 'chapters/11-chemical-kinetics' },
          ],
        },
        {
          label: 'Inorganic Chemistry (Ch 12–15)',
          items: [
            { label: '12 · p-Block (Groups 13–14)', slug: 'chapters/12-p-block-13-14' },
            { label: '13 · p-Block (Groups 15–18)', slug: 'chapters/13-p-block-15-18' },
            { label: '14 · d- and f-Block Elements', slug: 'chapters/14-d-and-f-block' },
            { label: '15 · Coordination Compounds', slug: 'chapters/15-coordination-compounds' },
          ],
        },
        {
          label: 'Organic & Biomolecules (Ch 16–25)',
          items: [
            { label: '16 · General Organic Chemistry', slug: 'chapters/16-goc' },
            { label: '17 · Isomerism', slug: 'chapters/17-isomerism' },
            { label: '18 · Purification & Analysis', slug: 'chapters/18-purification-analysis' },
            { label: '19 · Hydrocarbons', slug: 'chapters/19-hydrocarbons' },
            { label: '20 · Haloalkanes & Haloarenes', slug: 'chapters/20-haloalkanes-haloarenes' },
            { label: '21 · Alcohols, Phenols & Ethers', slug: 'chapters/21-alcohols-phenols-ethers' },
            { label: '22 · Aldehydes & Ketones', slug: 'chapters/22-aldehydes-ketones' },
            { label: '23 · Carboxylic Acids & Deriv.', slug: 'chapters/23-carboxylic-acids' },
            { label: '24 · Amines & Diazonium Salts', slug: 'chapters/24-amines-diazonium' },
            { label: '25 · Biomolecules', slug: 'chapters/25-biomolecules' },
          ],
        },
        {
          label: 'Reference',
          items: [
            { label: 'Consolidated Formula Sheet', slug: 'reference/formula-sheet' },
            { label: 'Concept Frequency', slug: 'reference/concept-frequency' },
            { label: 'Progress Tracker', slug: 'reference/progress' },
          ],
        },
      ],
      pagination: true,
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
    }),
  ],
});
