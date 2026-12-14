import type { PackageCard } from '../../feature/packages/packages.interface';

/** The heading of a package page: its npm name, version, description and links. */
export function PageHeader({
	pkg,
	description,
	links,
}: {
	pkg: PackageCard;
	description: string;
	links: { readme: string; npm: string };
}) {
	return (
		<header className="grid gap-2">
			<div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
				<h1 className="m-0 text-2xl font-semibold break-all text-(--c-text-strong) sm:text-3xl">
					@wawjs/{pkg.name}
				</h1>
				{pkg.version && (
					<span className="rounded-full border border-(--c-border) px-2 py-0.5 text-sm">
						{pkg.version}
					</span>
				)}
			</div>
			<p className="m-0 max-w-3xl">{description}</p>
			<div className="flex flex-wrap gap-4 text-sm font-medium">
				<a href={pkg.readme} target="_blank" rel="noopener" className="underline">
					{links.readme}
				</a>
				<a href={pkg.npm} target="_blank" rel="noopener" className="underline">
					{links.npm}
				</a>
			</div>
		</header>
	);
}
