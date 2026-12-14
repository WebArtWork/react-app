import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import {
	createStaticHandler,
	createStaticRouter,
	StaticRouterProvider,
	type HydrationState,
} from 'react-router';
import { prerenderPaths, routes, type RouteHandle } from './app/app.routes';
import { environment } from './environments/environment';

export { prerenderPaths };
export const siteUrl = environment.siteUrl;

export interface RenderResult {
	/** The markup of `#root`. React 19 puts the page's title, meta and link tags first; prerender.mjs moves them. */
	html: string;
	status: number;
	/** What the browser router starts from (`window.__staticRouterHydrationData`). */
	hydrationData: HydrationState;
	/** Source files of the matched lazy pages, to link their CSS and chunks. */
	modules: string[];
}

/** Renders one URL of the site to HTML; used only by the pre-render step, never shipped to the browser. */
export async function render(url: string): Promise<RenderResult> {
	const { query, dataRoutes } = createStaticHandler(routes);
	const context = await query(new Request(new URL(url, 'http://localhost')));

	if (context instanceof Response)
		throw new Error(`${url} answered ${context.status}, not a page`);

	const router = createStaticRouter(dataRoutes, context);
	const html = renderToString(
		<StrictMode>
			<StaticRouterProvider router={router} context={context} hydrate={false} />
		</StrictMode>,
	);

	return {
		html,
		status: context.statusCode,
		hydrationData: {
			loaderData: context.loaderData,
			actionData: context.actionData,
			errors: context.errors,
		},
		modules: context.matches
			.map(match => (match.route.handle as RouteHandle | undefined)?.module)
			.filter((module): module is string => !!module),
	};
}
