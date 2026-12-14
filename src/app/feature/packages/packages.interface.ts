/** A package with a demo page in this app. */
export interface PackageInfo {
	/** Route path and folder under `pages/`. */
	slug: string;
	/** npm name without the scope, for example `react-core`. */
	name: string;
	/** Short label for the navigation. */
	label: string;
	/** One sentence in English; the key of its translations. */
	description: string;
	/** Where its source and README live. */
	repository: string;
	/** Folder of the package inside the repository, when it is a monorepo. */
	directory?: string;
}

/** A package card on the home page. */
export interface PackageCard extends PackageInfo {
	version?: string;
	npm: string;
	readme: string;
}
