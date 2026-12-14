// Minify: node build/minify.mjs (runs inside npm run build, before build.mjs)
// Writes .min copies next to the readable sources. Pages load the .min files (layout.mjs);
// always edit css/ironworks.css and js/*.js, never the .min files.
// Why: Semrush Site Audit flagged 24 unminified JS/CSS warnings (review 2026-11-20).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { transform } from 'esbuild';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILES = [
  ['css/ironworks.css', 'css/ironworks.min.css', 'css'],
  ['js/ironworks.js', 'js/ironworks.min.js', 'js'],
  ['js/forms.js', 'js/forms.min.js', 'js'],
];

for (const [src, out, loader] of FILES) {
  const code = fs.readFileSync(path.join(ROOT, src), 'utf8');
  // target es2019 keeps syntax the sources already use; no bundling, so file-level scope is unchanged.
  const { code: min } = await transform(code, { loader, minify: true, target: loader === 'js' ? 'es2019' : undefined, legalComments: 'none' });
  fs.writeFileSync(path.join(ROOT, out), min);
  console.log(`  ${src} ${code.length} → ${out} ${min.length} bytes`);
}
