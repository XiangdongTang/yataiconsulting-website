// The inquiry backend only accepts business categories it knows. This check fails the build if the
// form's "Type of inquiry" options (src/i18n/en.ts) and INQUIRY_CATEGORIES (backend/wrangler.toml) differ.
import { readFileSync } from 'node:fs';

const en = readFileSync(new URL('../src/i18n/en.ts', import.meta.url), 'utf8');
const block = en.match(/types: \[([\s\S]*?)\]/)?.[1] ?? '';
const form = [...block.matchAll(/'((?:[^'\\]|\\.)*)'/g)].map((m) => m[1].replace(/\\'/g, "'"));
const toml = readFileSync(new URL('../backend/wrangler.toml', import.meta.url), 'utf8');
const backend = JSON.parse(toml.match(/INQUIRY_CATEGORIES = '''(.+?)'''/)?.[1] ?? '[]');

if (JSON.stringify(form) !== JSON.stringify(backend)) {
  console.error('Inquiry categories differ between the form and the backend:');
  console.error('  form:   ', form);
  console.error('  backend:', backend);
  process.exit(1);
}
console.log(`Inquiry categories match (${form.length}).`);
