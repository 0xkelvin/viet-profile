import { readFileSync, existsSync } from 'node:fs';
import { resolve, join } from 'node:path';
import assert from 'node:assert/strict';
const out = resolve('out');
const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
for (const route of ['index.html', 'research/embedded-ai/index.html']) {
  const html = readFileSync(join(out, route), 'utf8');
  for (const [, value] of html.matchAll(/(?:href|src)="([^"<>]+)"/g)) {
    if (!value.startsWith('/') || value.startsWith('//')) continue;
    assert(value.startsWith(`${base}/`), `${route}: missing base path on ${value}`);
    const pathname = value.split(/[?#]/)[0].slice(base.length);
    const file = pathname.endsWith('/') ? `${pathname}index.html` : pathname;
    assert(existsSync(join(out, decodeURIComponent(file))), `${route}: missing export for ${value}`);
  }
  if (process.env.NEXT_PUBLIC_SITE_AUDIENCE === 'public') {
    assert(!html.includes('PRIVATE PREVIEW'), `${route}: private banner in public export`);
    assert(!html.includes('Private research draft'), `${route}: private label in public export`);
  }
}
assert(existsSync(join(out, 'images/uart-online.png')), 'Project screenshot missing');
console.log(`Verified root and research routes, assets and internal links for ${base || '/'} hosting.`);
