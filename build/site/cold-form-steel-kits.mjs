import { systemPage, systemFaqs } from './_systems.mjs';
import { R } from '../blocks.mjs';
// Intro and FAQ facts: Structure/facts.md (scope, roller) + cold-form-vs-red-iron and post-frame-vs-steel-building
// articles (live since 2026-10-17; Spencer's technical review in Structure/spencer-review-comparisons.md items 14, 15, 18, 20).
export default systemPage({
  slug: 'cold-form-steel-kits', name: 'Cold-Form Steel Kits', crumb: 'Cold-Form Steel Kits',
  heading: 'Cold-Form Steel Building Kits',
  title: 'Cold-Form Metal Building Kits | Ironworks, Morrill NE',
  desc: 'Cold-form steel building kits for commercial and residential builds in the Scottsbluff-Morrill region. Designed, supplied, and installed by Ironworks.',
  lead: 'Engineered steel framing kits that go up fast, for commercial and residential builds.',
  photo: ['Real_pictures/7.webp', 'Cold-form steel arch framing against blue sky', 'Cold-form framing'],
  intro: [
    'Cold-form steel kits are steel building kits framed with lighter C- and Z-shaped members formed from steel sheet, usually galvanized. The members are lighter and easier to handle on site than heavy structural steel, and the frame anchors to a concrete foundation.',
    'These metal building kits are a common fit for moderate-size commercial and residential buildings. Ironworks supplies the kit and can install it, with PBR panels and trim rolled on our own sheet-metal roller in Morrill. For a large commercial or industrial building with very wide spans, look at [red iron steel buildings](red-iron-buildings.html).',
  ],
  goodFor: ['Commercial buildings', 'Residential buildings'],
  notes: [['figure', ['Real_pictures/10.webp', 'Cold-form building frame on hillside site', 'Cold-form build on a hillside site']]],
  faqs: [
    ['Cold-form steel or post-frame: what’s the difference?', 'A cold-form steel building uses a steel frame anchored to a concrete foundation. A post-frame building uses wood columns and trusses set in the ground or on piers, which makes it easy to add insulation and interior walls. See [post-frame vs pole barn vs steel building](post-frame-vs-steel-building.html).'],
    ...systemFaqs('cold-form steel kits'),
  ],
  related: [R.POST_FRAME, R.RED_IRON, R.COLD_FORM_VS_RED_IRON, R.POST_FRAME_VS_STEEL],
});
