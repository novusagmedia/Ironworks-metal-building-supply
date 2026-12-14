import { systemPage, systemFaqs } from './_systems.mjs';
import { R } from '../blocks.mjs';
// Intro and FAQ facts: Structure/facts.md (scope, states) + cold-form-vs-red-iron and post-frame-vs-steel-building
// articles (live since 2026-10-17; Spencer's technical review in Structure/spencer-review-comparisons.md items 14, 16, 19, 20).
export default systemPage({
  slug: 'red-iron-buildings', name: 'Red Iron Buildings', crumb: 'Red Iron Buildings',
  heading: 'Red Iron Steel Buildings',
  title: 'Red Iron Steel Buildings in Nebraska | Ironworks, Morrill NE',
  desc: 'Pre-engineered red iron steel buildings for commercial and industrial builds in the Scottsbluff-Morrill region, supplied and installed by Ironworks.',
  lead: 'Pre-engineered structural steel for large commercial and industrial builds. Serious strength for demanding builds.',
  // No photo: none of the library shows red iron (photos 5/8/13 are galvanized cold-form). See Structure/shot-list.md.
  photo: null,
  intro: [
    'Red iron buildings are steel buildings framed with heavy structural steel: beams and columns that usually ship with a red primer coat, which is where the name comes from. The frame anchors to a concrete foundation. Red iron is the usual choice for larger commercial and industrial buildings and for very wide open spans.',
    'Ironworks supplies and installs red iron steel buildings for Scottsbluff, Gering, and Morrill, with project-specific service across Nebraska, Wyoming, South Dakota, and northern Colorado. For a moderate-size commercial or residential building, [cold-form steel kits](cold-form-steel-kits.html) are a common fit. Here’s [how cold-form and red iron compare](cold-form-vs-red-iron.html).',
  ],
  goodFor: ['Commercial buildings', 'Industrial buildings'],
  faqs: [
    ['Red iron or cold-form steel: which do I need?', 'Red iron is the usual choice for large commercial and industrial buildings and very wide spans. Cold-form steel kits are a common fit for moderate-size commercial and residential buildings. See [how they compare](cold-form-vs-red-iron.html).'],
    ...systemFaqs('red iron buildings'),
  ],
  related: [R.COLD_FORM, R.POST_FRAME, R.COLD_FORM_VS_RED_IRON, R.POST_FRAME_VS_STEEL],
});
