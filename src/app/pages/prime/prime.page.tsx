import '@wawjs/react-prime/resources/primereact.min.css';
import '@wawjs/react-prime/resources/themes/lara-light-blue/theme.css';
import { PageMeta } from '@wawjs/react-core';
import { Button } from '@wawjs/react-prime/button';
import { Checkbox } from '@wawjs/react-prime/checkbox';
import { Column } from '@wawjs/react-prime/column';
import { DataTable } from '@wawjs/react-prime/datatable';
import { Dropdown } from '@wawjs/react-prime/dropdown';
import { InputText } from '@wawjs/react-prime/inputtext';
import { ProgressBar } from '@wawjs/react-prime/progressbar';
import { Toast } from '@wawjs/react-prime/toast';
import { useTranslate } from '@wawjs/react-translate';
import { useRef, useState } from 'react';
import { packageBySlug, packageCards } from '../../feature/packages/packages.data';
import type { PackageCard } from '../../feature/packages/packages.interface';
import { DemoSection } from '../../shared/demo-section/demo-section';
import { PageHeader } from '../../shared/page-header/page-header';

const pkg = packageBySlug('prime') as PackageCard;
const rows = packageCards().map(card => ({ name: `@wawjs/${card.name}`, version: card.version }));

const formCode = `
import '@wawjs/react-prime/resources/themes/lara-light-blue/theme.css';
import { Button } from '@wawjs/react-prime/button';
import { Dropdown } from '@wawjs/react-prime/dropdown';
import { InputText } from '@wawjs/react-prime/inputtext';

<InputText value={name} onChange={e => setName(e.target.value)} />
<Dropdown value={city} options={cities} onChange={e => setCity(e.value)} />
<Button label="Send" onClick={() => toast.current?.show({ severity: 'success', summary: 'Sent' })} />
`;

const tableCode = `
import { Column } from '@wawjs/react-prime/column';
import { DataTable } from '@wawjs/react-prime/datatable';

<DataTable value={rows} stripedRows>
	<Column field="name" header="Package" />
	<Column field="version" header="Version" />
</DataTable>
`;

/** A few @wawjs/react-prime components, rendered by the pre-render step and hydrated. */
export function PrimePage() {
	const { t } = useTranslate();
	const toast = useRef<Toast>(null);
	const [name, setName] = useState('');
	const [city, setCity] = useState<string | null>(null);
	const [agree, setAgree] = useState(false);
	const cities = [
		{ label: t('Kamianets-Podilskyi'), value: 'kamianets' },
		{ label: t('Kyiv'), value: 'kyiv' },
		{ label: t('Lviv'), value: 'lviv' },
	];

	return (
		<div className="grid gap-6">
			<PageMeta
				title="@wawjs/react-prime"
				description={t(pkg.description)}
				canonical={`/${pkg.slug}`}
			/>
			<PageHeader
				pkg={pkg}
				description={t(pkg.description)}
				links={{ readme: 'README', npm: 'npm' }}
			/>
			<p className="m-0 max-w-3xl text-sm">
				{t(
					'This page uses the Lara light theme in both modes. Until 19.0.0 is published it runs the latest published version.',
				)}
			</p>
			<Toast ref={toast} position="bottom-center" />

			<DemoSection
				title={t('Form controls')}
				description={t('Text input, dropdown, checkbox and button with a toast message.')}
				code={formCode}
			>
				<label className="grid w-full gap-1 sm:w-auto">
					<span className="text-sm font-medium">{t('Your name')}</span>
					<InputText
						value={name}
						autoComplete="given-name"
						onChange={event => setName(event.target.value)}
					/>
				</label>
				<label className="grid w-full gap-1 sm:w-auto">
					<span className="text-sm font-medium">{t('City')}</span>
					<Dropdown
						value={city}
						options={cities}
						placeholder={t('Choose a city')}
						onChange={event => setCity(event.value as string)}
						className="w-full sm:w-56"
					/>
				</label>
				<label className="flex min-h-11 w-full items-center gap-2">
					<Checkbox checked={agree} onChange={event => setAgree(!!event.checked)} />
					<span>{t('I agree')}</span>
				</label>
				<Button
					label={t('Send')}
					disabled={!agree}
					onClick={() =>
						toast.current?.show({
							severity: 'success',
							summary: t('Sent'),
							detail: name ? t('Thank you, {name}!', { name }) : t('Thank you!'),
						})
					}
				/>
				<ProgressBar value={agree ? 100 : name ? 50 : 0} className="w-full" />
			</DemoSection>

			<DemoSection
				title={t('Data table')}
				description={t('The packages of this site and their installed versions.')}
				code={tableCode}
			>
				<DataTable value={rows} stripedRows className="w-full">
					<Column field="name" header={t('Package')} />
					<Column field="version" header={t('Version')} />
				</DataTable>
			</DemoSection>
		</div>
	);
}
