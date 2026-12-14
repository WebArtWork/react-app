import { useThemeMode } from '@wawjs/react-core';
import { useTranslate } from '@wawjs/react-translate';
import { NavLink } from 'react-router';
import { packages } from '../../feature/packages/packages.data';

const linkClass = ({ isActive }: { isActive: boolean }) =>
	`theme-interactive theme-focus inline-flex min-h-11 items-center rounded-(--radius-btn) px-3 font-medium ${
		isActive
			? 'bg-(--c-primary) text-(--c-on-primary)'
			: 'text-(--c-text-strong) hover:bg-(--c-bg-tertiary)'
	}`;

const iconButtonClass =
	'theme-interactive theme-focus inline-flex min-h-11 min-w-11 items-center justify-center rounded-(--radius-btn) font-semibold text-(--c-text-strong) hover:bg-(--c-bg-tertiary) aria-pressed:bg-(--c-bg-tertiary)';

/** Brand, package navigation, language and theme switches. On phones the navigation gets its own row. */
export function TopbarLayout() {
	const { t, language, languages, setLanguage } = useTranslate();
	const [mode, setMode] = useThemeMode();
	const next = mode === 'dark' ? 'light' : 'dark';

	return (
		<header className="sticky top-0 z-10 border-b border-(--c-border) bg-(--c-bg-secondary) pt-[env(safe-area-inset-top)]">
			<div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-2 gap-y-1 px-4 py-2 sm:px-6">
				<NavLink
					to="/"
					className="theme-focus mr-2 flex min-h-11 items-center gap-2 rounded-(--radius-btn) font-semibold text-(--c-text-strong) no-underline"
				>
					<img src="/logo.png" alt="" width="28" height="28" />
					<span>{t('React packages')}</span>
				</NavLink>
				<nav
					aria-label={t('Packages')}
					className="order-last flex w-full gap-1 sm:order-none sm:w-auto"
				>
					{packages.map(pkg => (
						<NavLink key={pkg.slug} to={`/${pkg.slug}`} className={linkClass}>
							{t(pkg.label)}
						</NavLink>
					))}
				</nav>
				<div className="ml-auto flex items-center gap-1">
					{languages.map(item => (
						<button
							key={item.code}
							type="button"
							lang={item.htmlLang ?? item.code}
							aria-label={item.nativeName}
							aria-pressed={item.code === language}
							className={iconButtonClass}
							onClick={() => void setLanguage(item.code)}
						>
							{item.code.toUpperCase()}
						</button>
					))}
					<button
						type="button"
						aria-label={t(next === 'dark' ? 'Dark mode' : 'Light mode')}
						className={iconButtonClass}
						onClick={() => setMode(next)}
					>
						<span className="material-symbols-outlined" aria-hidden="true">
							{next === 'dark' ? 'dark_mode' : 'light_mode'}
						</span>
					</button>
				</div>
			</div>
		</header>
	);
}
