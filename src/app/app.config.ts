import type { MetaDefaults } from '@wawjs/react-core';
import type { Language, TranslateConfig, Translations } from '@wawjs/react-translate';
import { environment } from '../environments/environment';

export const languages: Language[] = [
	{ code: 'en', name: 'English', nativeName: 'English' },
	{ code: 'ua', name: 'Ukrainian', nativeName: 'Українська', htmlLang: 'uk' },
];

const dictionaries = import.meta.glob<Translations>('../i18n/*.json', { import: 'default' });

/**
 * English is the source text, so its dictionary is empty and bundled; the pre-rendered HTML is English. Other
 * languages load when they are chosen or restored.
 */
export const translateConfig: TranslateConfig = {
	languages,
	defaultLanguage: 'en',
	translations: { en: {} },
	load: async code => {
		const load = dictionaries[`../i18n/${code}.json`];

		if (!load) throw new Error(`No translations for ${code}`);

		return load();
	},
};

export const metaDefaults: MetaDefaults = {
	siteUrl: environment.siteUrl,
	titleSuffix: ` | ${environment.siteName}`,
	description:
		'Every @wawjs/react-* package with a live demo: what a React 19 app gets from npm.',
	image: '/logo.png',
	robots: 'index, follow',
};
