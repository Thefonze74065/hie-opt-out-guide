// Copies the public site into dist/ for Cloudflare. Only what's listed here is
// published, so the README, docs and Worker code stay off the site.
import { cp, mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import { writeStateIndex } from './state-index.mjs';

const SITE = 'https://hie.linagupta.com';

await writeStateIndex();
await rm('dist', { recursive: true, force: true });
await mkdir('dist');

const pages = (await readdir('.')).filter(name => name.endsWith('.html')).sort();
for (const name of [...pages, 'assets', 'data', '_headers']) {
	await cp(name, `dist/${name}`, { recursive: true, filter: source => !source.endsWith('.md') });
}

// Cloudflare serves /states.html at /states
const urls = pages.map(name => name === 'index.html' ? '/' : `/${name.replace('.html', '')}`);
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(path => `  <url><loc>${SITE}${path}</loc></url>`).join('\n')}
</urlset>
`);
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

console.log(`Built ${pages.length} pages into dist/`);
