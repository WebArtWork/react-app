// Writes the installed version of every @wawjs/react-* package to src/data/packages/versions.json,
// so the home page shows the versions this build was made from. Runs before start and build.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const scope = join(root, 'node_modules', '@wawjs');
const out = join(root, 'src', 'data', 'packages', 'versions.json');
const versions = {};

if (existsSync(scope)) {
	for (const name of readdirSync(scope)
		.filter(name => name.startsWith('react-'))
		.sort()) {
		const file = join(scope, name, 'package.json');
		if (existsSync(file)) versions[name] = JSON.parse(readFileSync(file, 'utf8')).version;
	}
}

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JSON.stringify(versions, null, '\t') + '\n');
console.log(
	`Package versions: ${Object.keys(versions).length} written to src/data/packages/versions.json`,
);
