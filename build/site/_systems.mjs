import { F, OFFER } from '../facts.mjs';
import { page, R } from '../blocks.mjs';
import { andList } from './_shared.mjs';

// One template for all three building systems so they can't drift apart.
// name: the system's short name (nav, crumb, "good for" heading, Service schema).
// heading: the H1 and title wording, in the words buyers search (Semrush review 2026-12-14). Defaults to name.
// intro: page-specific paragraphs, from Structure/facts.md and the comparison articles only.
export function systemPage({ slug, name, heading = name, title, crumb, desc, lead, photo, intro = [], goodFor, notes, faqs, related }) {
  return page({
    slug, desc, crumb, lead, faqs,
    title: title || `${heading} | Ironworks, Morrill NE`,
    eyebrow: 'Buildings',
    h1: `${heading} for ${andList(F.markets)}`,
    cta: 'building',
    ogImage: photo ? photo[0] : undefined,
    blocks: [
      ...(photo ? [['figure', photo]] : []),
      ...intro.map((p) => ['p', p]),
      ['h2', `What ${name.toLowerCase()} are good for`],
      ['list', goodFor],
      ['h2', 'What Ironworks provides'],
      ['icons', [
        ['Design', `Lay it out in the [3D designer](3d-designer.html), then Spencer’s team reviews it with you.`],
        ['Review for your location', 'Every project is reviewed for where it will stand: your site, your wind, your snow.'],
        ['Materials', `${F.pbr.gauge} PBR panels in ${F.pbr.colors.length} colors, plus trim rolled on our own sheet-metal roller.`],
        ['Installation', 'Ironworks can take the building from design through installation. Concrete is handled by our subcontractor partners.'],
        ['Delivery', `${F.delivery}.`],
      ]],
      ...(notes || []),
      ['h2', 'How to start'],
      ['p', `Start a [${OFFER.building.name}](${OFFER.building.href}) with your use, site, size, and timeline. For building projects, Spencer’s team calls to go over the details and then meets with you in person. Ironworks serves ${andList(F.states)}.`],
    ],
    related,
    schemaExtra: [{ '@context': 'https://schema.org', '@type': 'Service', name, serviceType: name, description: desc,
      provider: { '@id': `${F.domain}/#business` }, areaServed: F.states.map((s) => ({ '@type': 'AdministrativeArea', name: s })) }],
  });
}

// Questions every building page answers the same way, from facts.mjs only. No prices, sizes, lead times, or warranties.
export const systemFaqs = (what) => [
  ['How far does Ironworks deliver?', `${F.delivery}. Ironworks serves ${andList(F.states)}.`],
  [`Does Ironworks install ${what}?`, 'Yes. Ironworks can take the building from design through installation. Concrete is handled by our subcontractor partners.'],
  ['Can I design the building myself first?', 'Yes. Lay out the size, doors, and colors in the [3D designer](3d-designer.html), then Spencer’s team reviews the design with you. A 3D design is not a quote.'],
];
