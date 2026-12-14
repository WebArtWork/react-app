// @vitest-environment node
import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { routes, type RouteHandle } from './app/app.routes';
import { prerenderPaths, render } from './main.server';

describe('pre-render', () => {
	it.each(prerenderPaths)('renders %s with its head tags first', async path => {
		const result = await render(path);

		expect(result.status).toBe(200);
		// tools/prerender.mjs moves the leading hoisted tags into <head>.
		expect(result.html.indexOf('<title>')).toBeGreaterThanOrEqual(0);
		expect(result.html.indexOf('<title>')).toBeLessThan(result.html.indexOf('<header'));
		expect(result.html).toContain('<link rel="canonical"');
		expect(result.html).toContain('<h1');
		expect(result.modules.length).toBeGreaterThan(0);
	});

	it('renders unknown paths as the not-found page without a canonical link', async () => {
		const result = await render('/missing/page');

		expect(result.html).toContain('noindex');
		expect(result.html).not.toContain('rel="canonical"');
		expect(result.modules).toEqual(['src/app/pages/not-found/not-found.page.tsx']);
	});

	it('names an existing file in every handle.module', () => {
		const handles = (routes[0]?.children ?? []).map(
			route => (route.handle as RouteHandle).module,
		);

		for (const module of handles) expect(existsSync(module), module).toBe(true);
	});
});
