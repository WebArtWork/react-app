import versions from '../../../data/packages/versions.json';
import type { PackageCard, PackageInfo } from './packages.interface';

/** Every package with a page in this app, in navigation order. */
export const packages: PackageInfo[] = [
	{
		slug: 'core',
		name: 'react-core',
		label: 'Core',
		description:
			'Store, page meta, OS detection, emitter, theme mode and the startup screen, safe during pre-rendering.',
		repository: 'https://github.com/WebArtWork/react-packages',
		directory: 'packages/react-core',
	},
	{
		slug: 'translate',
		name: 'react-translate',
		label: 'Translate',
		description:
			'Translations keyed by the English text, a language switch that is saved, and pre-rendered HTML in the default language.',
		repository: 'https://github.com/WebArtWork/react-packages',
		directory: 'packages/react-translate',
	},
	{
		slug: 'prime',
		name: 'react-prime',
		label: 'Prime',
		description: 'The React UI library of App ITKP: more than 90 components with themes.',
		repository: 'https://github.com/WebArtWork/react-prime',
	},
];

const installed: Record<string, string> = versions;

/** The cards of the home page, with the installed version and links. */
export function packageCards(): PackageCard[] {
	return packages.map(pkg => ({
		...pkg,
		version: installed[pkg.name],
		npm: `https://www.npmjs.com/package/@wawjs/${pkg.name}`,
		readme: pkg.directory
			? `${pkg.repository}/tree/master/${pkg.directory}#readme`
			: `${pkg.repository}#readme`,
	}));
}

/** The package of a route, by its slug. */
export function packageBySlug(slug: string): PackageCard | undefined {
	return packageCards().find(pkg => pkg.slug === slug);
}
