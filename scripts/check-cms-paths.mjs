// CMS content guard: commits made by Sveltia CMS (message starts with "CMS:") and pull requests from
// cms/* branches may only change content and uploads (images and PDFs only – no SVG/HTML/JS). Anything else fails the build, so the site is
// not deployed.  Usage: node scripts/check-cms-paths.mjs <base-sha> <head-sha> [--all]
//   --all  check every changed file in the range (used for cms/* pull requests)
import { execFileSync } from 'node:child_process';

const ALLOWED = [/^src\/content\/(insights|updates|events)\/[^/]+\.md$/, /^public\/images\/uploads\/[\w\-./]+\.(jpe?g|png|webp|gif|avif|pdf)$/i];
const [base, head, flag] = process.argv.slice(2);
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();

if (!base || !head || /^0+$/.test(base)) {
  console.log('CMS guard: no base commit to compare with – skipped.');
  process.exit(0);
}

const bad = [];
if (flag === '--all') {
  for (const f of git('diff', '--name-only', `${base}...${head}`).split('\n').filter(Boolean)) {
    if (!ALLOWED.some((re) => re.test(f))) bad.push(`${f} (pull request from a cms/ branch)`);
  }
} else {
  const commits = git('rev-list', '--no-merges', `${base}..${head}`).split('\n').filter(Boolean);
  for (const sha of commits) {
    if (!git('log', '-1', '--format=%s', sha).startsWith('CMS:')) continue;
    for (const f of git('diff-tree', '--no-commit-id', '--name-only', '-r', sha).split('\n').filter(Boolean)) {
      if (!ALLOWED.some((re) => re.test(f))) bad.push(`${f} (commit ${sha.slice(0, 7)})`);
    }
  }
}

if (bad.length) {
  console.error('CMS guard FAILED – the CMS changed files outside src/content/ and public/images/uploads/:');
  for (const b of bad) console.error(`  - ${b}`);
  process.exit(1);
}
console.log('CMS guard passed.');
