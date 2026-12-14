// Writes a static HTML file for every route after `vite build` (client) and `vite build --ssr` (server):
// dist/client/<path>/index.html, 404.html, sitemap.xml and robots.txt. The browser bundle then hydrates the page.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const client = join(root, 'dist', 'client');
const server = join(root, 'dist', 'server');
const template = readFileSync(join(client, 'index.html'), 'utf8');
const manifest = JSON.parse(readFileSync(join(client, '.vite', 'manifest.json'), 'utf8'));
const { render, prerenderPaths, siteUrl } = await import(
	pathToFileURL(join(server, 'main.server.js')).href
);

if (!template.includes('<!--app-head-->') || !template.includes('<!--app-html-->')) {
	throw new Error('index.html needs the <!--app-head--> and <!--app-html--> placeholders');
}

// React 19 renders the <title>, <meta> and <link> tags of a page first in its output; they belong in <head>.
const hoistable =
	/^(?:<title>[\s\S]*?<\/title>|<meta\b[^>]*>|<link\b[^>]*>|<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>)/;

function splitHead(html) {
	let head = '';
	let rest = html;
	let match;

	while ((match = rest.match(hoistable))) {
		head += match[0];
		rest = rest.slice(match[0].length);
	}

	return { head, body: rest };
}

// The CSS and the static imports of the lazy pages a route renders, so the page is styled before the bundle runs.
function pageAssets(modules) {
	const css = new Set();
	const chunks = new Set();
	const seen = new Set();
	const visit = key => {
		const entry = manifest[key];

		// The entry, its CSS and its imports are already in index.html.
		if (!entry || entry.isEntry || seen.has(key)) return;

		seen.add(key);
		entry.css?.forEach(file => css.add(file));
		chunks.add(entry.file);

		entry.imports?.forEach(visit);
	};

	for (const module of modules) {
		if (!manifest[module])
			throw new Error(`${module} is not in the Vite manifest (check handle.module)`);
		visit(module);
	}

	return [
		...[...css].map(file => `<link rel="stylesheet" href="/${file}">`),
		...[...chunks].map(file => `<link rel="modulepreload" href="/${file}">`),
	].join('');
}

// JSON inside a <script>: escape `<` so data can never close the element.
const inlineJson = value => JSON.stringify(value).replace(/</g, '\\u003c');

async function renderPage(url) {
	const result = await render(url);
	const { head, body } = splitHead(result.html);
	const html = template
		.replace(
			'<!--app-head-->',
			() =>
				`${head}${pageAssets(result.modules)}<script>window.__staticRouterHydrationData=${inlineJson(result.hydrationData)}</script>`,
		)
		.replace('<!--app-html-->', () => body);

	return { html, head, status: result.status };
}

const canonical = path =>
	path === '/'
		? siteUrl
		: `${siteUrl.replace(/\/$/, '')}${path.endsWith('/') ? path : `${path}/`}`;
const indexed = [];

for (const path of prerenderPaths) {
	const page = await renderPage(path);

	if (page.status !== 200) throw new Error(`${path} rendered with status ${page.status}`);

	const file = path === '/' ? join(client, 'index.html') : join(client, path, 'index.html');

	mkdirSync(dirname(file), { recursive: true });
	writeFileSync(file, page.html);

	if (!/<meta name="robots" content="[^"]*noindex/.test(page.head)) indexed.push(canonical(path));

	console.log(`Pre-rendered ${path}`);
}

// GitHub Pages serves 404.html for every unknown path; the router renders the not-found page there too.
const notFound = await renderPage('/404');
writeFileSync(join(client, '404.html'), notFound.html);
console.log('Pre-rendered 404.html');

const sitemap = [
	'<?xml version="1.0" encoding="UTF-8"?>',
	'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
	...indexed.map(url => `\t<url><loc>${url}</loc></url>`),
	'</urlset>',
	'',
].join('\n');

writeFileSync(join(client, 'sitemap.xml'), sitemap);
writeFileSync(
	join(client, 'robots.txt'),
	`User-agent: *\nAllow: /\n\nSitemap: ${siteUrl.replace(/\/$/, '')}/sitemap.xml\n`,
);
console.log(`sitemap.xml lists ${indexed.length} pages; robots.txt written`);

// The manifest is a build input for this step only.
rmSync(join(client, '.vite'), { recursive: true, force: true });
