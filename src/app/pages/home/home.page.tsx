import { JsonLd, PageMeta } from '@wawjs/react-core';
import { useTranslate } from '@wawjs/react-translate';
import { Link } from 'react-router';
import { environment } from '../../../environments/environment';
import { packageCards } from '../../feature/packages/packages.data';

const cards = packageCards();

/** The package list with versions and links. */
export function HomePage() {
	const { t } = useTranslate();

	return (
		<div className="grid gap-6">
			<PageMeta
				title={t('Demos of every @wawjs React package')}
				description={t(
					'Every @wawjs/react-* package with a live demo: what a React 19 app gets from npm.',
				)}
				canonical="/"
			/>
			<JsonLd
				data={{
					'@context': 'https://schema.org',
					'@type': 'WebSite',
					name: environment.siteName,
					url: environment.siteUrl,
				}}
			/>
			<header className="grid gap-2">
				<p className="m-0 text-sm font-semibold tracking-wide uppercase">Web Art Work</p>
				<h1 className="m-0 text-3xl font-semibold text-(--c-text-strong) sm:text-4xl">
					{t('React packages')}
				</h1>
				<p className="m-0 max-w-3xl">
					{t(
						'Every @wawjs/react-* package with a live demo. This site is built from the published versions and pre-rendered, so it shows what a React 19 app gets from npm.',
					)}
				</p>
			</header>
			<ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
				{cards.map(card => (
					<li
						key={card.slug}
						className="grid content-start gap-3 rounded-(--radius-card) border border-(--c-border) bg-(--c-bg-secondary) p-4 shadow-(--shadow-sm)"
					>
						<div className="flex flex-wrap items-baseline justify-between gap-2">
							<h2 className="m-0 text-lg font-semibold break-all text-(--c-text-strong)">
								<Link to={`/${card.slug}`} className="theme-focus no-underline">
									@wawjs/{card.name}
								</Link>
							</h2>
							{card.version && (
								<span className="rounded-full border border-(--c-border) px-2 py-0.5 text-sm">
									{card.version}
								</span>
							)}
						</div>
						<p className="m-0">{t(card.description)}</p>
						<div className="flex flex-wrap gap-4 text-sm font-medium">
							<Link to={`/${card.slug}`} className="underline">
								{t('Demo')}
							</Link>
							<a
								href={card.readme}
								target="_blank"
								rel="noopener"
								className="underline"
							>
								README
							</a>
							<a href={card.npm} target="_blank" rel="noopener" className="underline">
								npm
							</a>
						</div>
					</li>
				))}
			</ul>
		</div>
	);
}
