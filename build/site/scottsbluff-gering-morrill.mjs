import { F, OFFER } from '../facts.mjs';
import { page, R } from '../blocks.mjs';
import { phoneLink, andList } from './_shared.mjs';

export default page({
  slug: 'scottsbluff-gering-morrill',
  title: 'Metal Building Supply in Scottsbluff, Gering & Morrill | Ironworks',
  desc: 'A local metal building supplier in Morrill, NE, serving Scottsbluff and Gering: panels, trim, building packages, installation, and pickup Mon–Fri.',
  eyebrow: 'Local',
  crumb: 'Scottsbluff, Gering & Morrill',
  h1: 'Metal Building Supply in Scottsbluff, Gering & Morrill',
  lead: `Ironworks is in Morrill, a short drive from Scottsbluff and Gering. Panels, trim, building packages, and installation from people you can meet at the shop.`,
  cta: 'both',
  ogImage: 'Real_pictures/9.webp',
  blocks: [
    ['figure', ['Real_pictures/1.webp', 'Gray post-frame shop in winter', 'Residential shop']],
    ['h2', 'Why local matters'],
    ['list', [
      `Pick up at the shop: ${F.address.street}, ${F.address.city}. ${F.hours.pickup}.`,
      'Talk directly with Spencer about the project, and meet in person for building projects.',
      'Panels and trim rolled on our own sheet-metal roller.',
      'One company from design through installation.',
    ]],
    ['h2', 'What we supply'],
    ['icons', [
      ['Panels and trim', `[Metal roofing & siding panels](${R.PANELS[0]}) and [custom trim](${R.TRIM[0]}).`],
      ['Buildings', `[Post-frame buildings and pole barns](${R.POST_FRAME[0]}), [cold-form metal building kits](${R.COLD_FORM[0]}), and [red iron steel buildings](${R.RED_IRON[0]}).`],
      ['Doors and windows', `[${F.doorsWindows.garage} and ${F.doorsWindows.windows}](${R.DOORS[0]}).`],
    ]],
    ['h2', 'Steel and metal buildings near Scottsbluff'],
    ['p', `Ironworks supplies and installs steel buildings, metal building kits, and post-frame buildings for ${andList(F.markets)}. Lay out the building in the [3D designer](3d-designer.html), then Spencer’s team calls to go over the details and meets with you in person. Panels and trim are rolled on our own sheet-metal roller in Morrill.`],
    ['figure', ['Real_pictures/12.webp', 'Red gambrel barn with metal roof', 'Post-frame barn']],
    ['h2', 'Hours and contact'],
    ['p', `${F.hours.text}. ${F.hours.closed}. Call ${phoneLink}. Contractors: send a job through the [${OFFER.contractor.short}](${OFFER.contractor.href}).`],
  ],
  related: [R.POST_FRAME, R.COLD_FORM, R.RED_IRON, R.PROJECTS],
  // The local service, tied to the one business entity on the homepage. No aggregateRating, ever.
  schemaExtra: [{ '@context': 'https://schema.org', '@type': 'Service', name: 'Metal building supply', serviceType: 'Metal building supply',
    provider: { '@id': `${F.domain}/#business` }, areaServed: F.markets.map((c) => ({ '@type': 'City', name: `${c}, NE` })) }],
});
