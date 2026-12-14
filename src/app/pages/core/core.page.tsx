import {
	emitter,
	PageMeta,
	store,
	useEmitter,
	useHydrated,
	useOs,
	useThemeMode,
} from '@wawjs/react-core';
import { useTranslate } from '@wawjs/react-translate';
import { useEffect, useState } from 'react';
import { packageBySlug } from '../../feature/packages/packages.data';
import type { PackageCard } from '../../feature/packages/packages.interface';
import { Button } from '../../shared/button/button';
import { DemoSection } from '../../shared/demo-section/demo-section';
import { PageHeader } from '../../shared/page-header/page-header';

const pkg = packageBySlug('core') as PackageCard;
const NAME_KEY = 'demo.name';

const storeCode = `
import { store } from '@wawjs/react-core';

store.set('demo.name', name); // saved as waStoredemo.name
store.get('demo.name'); // null during pre-rendering and when storage is blocked
`;

const themeCode = `
import { useThemeMode } from '@wawjs/react-core';

const [mode, setMode] = useThemeMode();
setMode(mode === 'dark' ? 'light' : 'dark'); // sets <html data-mode> and saves it
`;

const osCode = `
import { useOs } from '@wawjs/react-core';

const os = useOs(); // 'unknown' until hydration, then the detected system
`;

const emitterCode = `
import { emitter, useEmitter } from '@wawjs/react-core';

useEmitter<number>('demo.ping', count => setReceived(count));
emitter.emit('demo.ping', sent + 1);
`;

const metaCode = `
import { MetaProvider, PageMeta } from '@wawjs/react-core';

<MetaProvider value={{ siteUrl: 'https://example.com', titleSuffix: ' | Example' }}>
	<PageMeta title="Core" description="..." canonical="/core" />
</MetaProvider>
`;

/** Live demos of @wawjs/react-core. */
export function CorePage() {
	const { t } = useTranslate();
	const hydrated = useHydrated();
	const [mode, setMode] = useThemeMode();
	const os = useOs();
	const [name, setName] = useState('');
	const [saved, setSaved] = useState<string | null>(null);
	const [sent, setSent] = useState(0);
	const [received, setReceived] = useState(0);

	// The saved value exists only in the browser; reading it after hydration keeps the pre-rendered HTML valid.
	useEffect(() => {
		const value = store.get(NAME_KEY);

		setSaved(value);
		setName(value ?? '');
	}, []);

	useEmitter<number>('demo.ping', count => setReceived(count));

	const save = () => {
		if (name.trim()) store.set(NAME_KEY, name.trim());
		else store.remove(NAME_KEY);

		setSaved(store.get(NAME_KEY));
	};

	return (
		<div className="grid gap-6">
			<PageMeta
				title="@wawjs/react-core"
				description={t(pkg.description)}
				canonical={`/${pkg.slug}`}
			/>
			<PageHeader
				pkg={pkg}
				description={t(pkg.description)}
				links={{ readme: 'README', npm: 'npm' }}
			/>

			<DemoSection
				title={t('Store')}
				description={t(
					'Saves to localStorage with the waStore prefix. During pre-rendering and in blocked storage it stores nothing instead of throwing.',
				)}
				code={storeCode}
			>
				<label className="grid w-full gap-1 sm:w-auto">
					<span className="text-sm font-medium">{t('Your name')}</span>
					<input
						type="text"
						autoComplete="given-name"
						value={name}
						onChange={event => setName(event.target.value)}
						className="theme-focus min-h-11 rounded-(--radius) border border-(--c-border) bg-(--c-bg-tertiary) px-3 text-(--c-text-strong)"
					/>
				</label>
				<Button onClick={save} className="self-end">
					{t('Save')}
				</Button>
				<p className="m-0 w-full">
					{t('Saved value: {value}', { value: saved ?? t('nothing yet') })}
				</p>
			</DemoSection>

			<DemoSection
				title={t('Theme mode')}
				description={t(
					'Light and dark mode on <html data-mode>. The inline script in index.html applies the saved mode before first paint.',
				)}
				code={themeCode}
			>
				<Button
					aria-pressed={hydrated && mode === 'light'}
					onClick={() => setMode('light')}
				>
					{t('Light')}
				</Button>
				<Button aria-pressed={hydrated && mode === 'dark'} onClick={() => setMode('dark')}>
					{t('Dark')}
				</Button>
			</DemoSection>

			<DemoSection
				title={t('OS detection')}
				description={t(
					'Detects the operating system and the kind of device from client hints and the user agent.',
				)}
				code={osCode}
			>
				<dl className="m-0 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
					<dt className="font-medium">{t('System')}</dt>
					<dd className="m-0">
						{os.label} {os.version}
					</dd>
					<dt className="font-medium">{t('Device')}</dt>
					<dd className="m-0">{os.device || os.formFactor}</dd>
				</dl>
			</DemoSection>

			<DemoSection
				title={t('Emitter')}
				description={t(
					'A small synchronous event bus. useEmitter listens while the component is mounted.',
				)}
				code={emitterCode}
			>
				<Button
					onClick={() => {
						const next = sent + 1;

						setSent(next);
						emitter.emit('demo.ping', next);
					}}
				>
					{t('Emit')}
				</Button>
				<p className="m-0">{t('Received: {count}', { count: received })}</p>
			</DemoSection>

			<DemoSection
				title={t('Page meta')}
				description={t(
					'Title, description, canonical link and Open Graph tags. React 19 puts them in <head>, and the pre-render step writes them into the HTML of every page.',
				)}
				code={metaCode}
			>
				<p className="m-0">
					{t('Open the page source: this page was pre-rendered with these tags.')}
				</p>
			</DemoSection>
		</div>
	);
}
