import { PageMeta } from '@wawjs/react-core';
import { useTranslate } from '@wawjs/react-translate';
import { Link } from 'react-router';

/** Every unknown path. Not indexed, so it has no canonical link. */
export function NotFoundPage() {
	const { t } = useTranslate();

	return (
		<div className="grid justify-items-start gap-3 py-10">
			<PageMeta
				title={t('Page not found')}
				description={t('This page does not exist.')}
				robots="noindex, follow"
			/>
			<p className="m-0 text-5xl font-semibold text-(--c-text-strong)">404</p>
			<h1 className="m-0 text-2xl font-semibold text-(--c-text-strong)">
				{t('Page not found')}
			</h1>
			<p className="m-0">{t('This page does not exist.')}</p>
			<Link
				to="/"
				className="theme-interactive theme-focus inline-flex min-h-11 items-center rounded-(--radius-btn) bg-(--c-primary) px-4 font-medium text-(--c-on-primary) no-underline"
			>
				{t('Back to the packages')}
			</Link>
		</div>
	);
}
