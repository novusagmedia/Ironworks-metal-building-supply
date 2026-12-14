import { systemPage, systemFaqs } from './_systems.mjs';
import { R } from '../blocks.mjs';
import { F } from '../facts.mjs';
import { andList } from './_shared.mjs';
// Copy source: approved homepage building cards + Who We Serve (live site, Jul 2026).
// Intro and FAQ facts: Structure/facts.md (scope, PBR gauge and colors) + post-frame-vs-steel-building article
// (live since 2026-10-17; Spencer's technical review in Structure/spencer-review-comparisons.md items 13–15).
export default systemPage({
  slug: 'post-frame-buildings', name: 'Post-Frame Buildings', crumb: 'Post-Frame Buildings',
  heading: 'Post-Frame Buildings & Pole Barns',
  desc: 'Post-frame buildings and pole barns for ag, shop, and residential use in the Scottsbluff-Morrill region. Designed, supplied, and installed by Ironworks.',
  lead: 'The most versatile system for ag, commercial, and residential. Strong, fast to build, and cost-effective across large spans.',
  photo: ['Real_pictures/9.webp', 'Post-frame barndominium at golden hour built by Ironworks', 'Post-frame barndominium'],
  intro: [
    'Post-frame is today’s version of the pole barn: engineered or laminated wood columns, wood trusses, and girts, skinned in metal roofing and siding panels. The columns are set in the ground or on piers, and the wood framing makes it easy to add insulation, liner panels, and interior walls.',
    `That makes post-frame a common pick for ag barns, equipment storage, garages, and metal shop buildings around Scottsbluff, Gering, and Morrill. Ironworks supplies and installs post-frame buildings, with ${F.pbr.gauge} PBR panels and trim rolled on our own sheet-metal roller in Morrill.`,
  ],
  goodFor: ['Ag barns and shops', 'Equipment storage buildings', 'Personal shops and garages', 'Horse barns and hobby buildings', 'Small commercial projects'],
  notes: [['figure', ['Real_pictures/6.webp', 'Tan post-frame barn with carriage doors', 'Post-frame barn']]],
  faqs: [
    ['Is a pole barn the same as a post-frame building?', 'Close. Post-frame is the modern, engineered version of the pole barn. See [post-frame vs pole barn vs steel building](post-frame-vs-steel-building.html).'],
    ['What colors do the panels come in?', `PBR panels are ${F.pbr.gauge}, in ${andList(F.pbr.colors.map((c) => c.toLowerCase()))}. ${F.pbr.moreColors}.`],
    ...systemFaqs('post-frame buildings'),
  ],
  related: [R.COLD_FORM, R.RED_IRON, R.POST_FRAME_VS_STEEL, R.PANELS],
});
