import '@wawjs/react-core/startup.css';
import './styles/tailwind.css';
import './styles.scss';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { createBrowserRouter, matchRoutes, type HydrationState } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { routes } from './app/app.routes';

declare global {
	interface Window {
		/** Written by tools/prerender.mjs into every pre-rendered page. */
		__staticRouterHydrationData?: HydrationState;
	}
}

/**
 * Loads the lazy pages of the current URL before hydrating, so the first client render matches the pre-rendered
 * HTML instead of showing a fallback.
 */
async function loadInitialRoutes(): Promise<void> {
	const matches = matchRoutes(routes, window.location) ?? [];

	await Promise.all(
		matches.map(async ({ route }) => {
			if (typeof route.lazy !== 'function') return;

			const loaded = await route.lazy();

			Object.assign(route, { ...loaded, lazy: undefined });
		}),
	);
}

async function start(): Promise<void> {
	await loadInitialRoutes();

	const router = createBrowserRouter(routes, {
		hydrationData: window.__staticRouterHydrationData,
	});
	const container = document.getElementById('root');

	if (!container) throw new Error('#root is missing in index.html');

	const app = (
		<StrictMode>
			<RouterProvider router={router} />
		</StrictMode>
	);

	// Pre-rendered pages hydrate; the development server serves an empty root and renders.
	if (container.firstElementChild) hydrateRoot(container, app);
	else createRoot(container).render(app);
}

void start();
