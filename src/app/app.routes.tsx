import type { RouteObject } from 'react-router';
import { App } from './app';

/** What the pre-render step needs to know about a route. */
export interface RouteHandle {
	/** Source file of the lazy page, as in the Vite manifest, so its CSS and chunks are linked in the HTML. */
	module: string;
}

/** Every page loads lazily; `handle.module` must name the file the `lazy` function imports. */
export const routes: RouteObject[] = [
	{
		path: '/',
		Component: App,
		children: [
			{
				index: true,
				handle: { module: 'src/app/pages/home/home.page.tsx' } satisfies RouteHandle,
				lazy: async () => ({
					Component: (await import('./pages/home/home.page')).HomePage,
				}),
			},
			{
				path: 'core',
				handle: { module: 'src/app/pages/core/core.page.tsx' } satisfies RouteHandle,
				lazy: async () => ({
					Component: (await import('./pages/core/core.page')).CorePage,
				}),
			},
			{
				path: 'translate',
				handle: {
					module: 'src/app/pages/translate/translate.page.tsx',
				} satisfies RouteHandle,
				lazy: async () => ({
					Component: (await import('./pages/translate/translate.page')).TranslatePage,
				}),
			},
			{
				path: 'prime',
				handle: { module: 'src/app/pages/prime/prime.page.tsx' } satisfies RouteHandle,
				lazy: async () => ({
					Component: (await import('./pages/prime/prime.page')).PrimePage,
				}),
			},
			{
				path: '*',
				handle: {
					module: 'src/app/pages/not-found/not-found.page.tsx',
				} satisfies RouteHandle,
				lazy: async () => ({
					Component: (await import('./pages/not-found/not-found.page')).NotFoundPage,
				}),
			},
		],
	},
];

/** The paths written as static HTML; `*` becomes `404.html`. */
export const prerenderPaths = ['/', '/core', '/translate', '/prime'];
