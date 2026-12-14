import { PageMeta } from '@wawjs/react-core';
import { T, useTranslate } from '@wawjs/react-translate';
import { packageBySlug } from '../../feature/packages/packages.data';
import type { PackageCard } from '../../feature/packages/packages.interface';
import { Button } from '../../shared/button/button';
import { DemoSection } from '../../shared/demo-section/demo-section';
import { PageHeader } from '../../shared/page-header/page-header';

const pkg = packageBySlug('translate') as PackageCard;

const providerCode = `
import { TranslateProvider } from '@wawjs/react-translate';

const config = {
	languages: [
		{ code: 'ua', name: 'Ukrainian', nativeName: 'Українська', htmlLang: 'uk' },
		{ code: 'en', name: 'English', nativeName: 'English' },
	],
	defaultLanguage: 'ua',
	translations: { ua }, // bundled: the pre-rendered HTML is translated
	load: code => import(\`./i18n/\${code}.json\`).then(m => m.default),
};

<TranslateProvider config={config}>{children}</TranslateProvider>
`;

const useCode = `
const { t, language, languages, setLanguage } = useTranslate();

t('Hello, {name}!', { name: 'Olena' });
setLanguage('ua'); // loads ua.json if needed and saves the choice
`;

const componentCode = `
import { T } from '@wawjs/react-translate';

<T>Translations are keyed by the English text.</T>
`;

/** Live demos of @wawjs/react-translate. */
export function TranslatePage() {
	const { t, language, languages, setLanguage } = useTranslate();

	return (
		<div className="grid gap-6">
			<PageMeta
				title="@wawjs/react-translate"
				description={t(pkg.description)}
				canonical={`/${pkg.slug}`}
			/>
			<PageHeader
				pkg={pkg}
				description={t(pkg.description)}
				links={{ readme: 'README', npm: 'npm' }}
			/>

			<DemoSection
				title={t('Switch the language')}
				description={t(
					'The choice is saved and restored on the next visit, right after hydration. The startup screen covers the page while that happens.',
				)}
				code={useCode}
			>
				{languages.map(item => (
					<Button
						key={item.code}
						lang={item.htmlLang ?? item.code}
						aria-pressed={item.code === language}
						onClick={() => void setLanguage(item.code)}
					>
						{item.nativeName}
					</Button>
				))}
				<p className="m-0 w-full">{t('Hello, {name}!', { name: 'Olena' })}</p>
			</DemoSection>

			<DemoSection
				title={t('The T component')}
				description={t('Translates its text where a hook is not handy.')}
				code={componentCode}
			>
				<p className="m-0">
					<T>Translations are keyed by the English text.</T>
				</p>
			</DemoSection>

			<DemoSection
				title={t('Provider')}
				description={t(
					'Bundle the default language so the pre-rendered HTML is translated; other languages load when chosen.',
				)}
				code={providerCode}
			>
				<p className="m-0">
					{t('This site pre-renders English and loads Ukrainian on demand.')}
				</p>
			</DemoSection>
		</div>
	);
}
