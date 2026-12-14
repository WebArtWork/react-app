import { MetaProvider, releaseStartup } from '@wawjs/react-core';
import { TranslateProvider, useTranslate } from '@wawjs/react-translate';
import { useEffect } from 'react';
import { Outlet, ScrollRestoration } from 'react-router';
import { metaDefaults, translateConfig } from './app.config';
import { TopbarLayout } from './layouts/topbar/topbar.layout';

/** Hides the startup screen once the saved language is applied, so the text never changes in view. */
function StartupRelease() {
	const { ready } = useTranslate();

	useEffect(() => {
		if (ready) releaseStartup();
	}, [ready]);

	return null;
}

/** The root of every route: providers, the top bar and the page. */
export function App() {
	return (
		<MetaProvider value={metaDefaults}>
			<TranslateProvider config={translateConfig}>
				<StartupRelease />
				<TopbarLayout />
				<main className="mx-auto w-full max-w-5xl px-4 pt-6 pb-[calc(3rem+env(safe-area-inset-bottom))] sm:px-6">
					<Outlet />
				</main>
				<ScrollRestoration />
			</TranslateProvider>
		</MetaProvider>
	);
}
