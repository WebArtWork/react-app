import type { ReactNode } from 'react';
import { CodeBlock } from '../code-block/code-block';

/** One demo on a package page: a heading, what it shows, the live part and the code behind it. */
export function DemoSection({
	title,
	description,
	code,
	children,
}: {
	title: string;
	description: string;
	code: string;
	children: ReactNode;
}) {
	return (
		<section className="grid gap-3 rounded-(--radius-card) border border-(--c-border) bg-(--c-bg-secondary) p-4 shadow-(--shadow-sm) sm:p-5">
			<h2 className="m-0 text-lg font-semibold text-(--c-text-strong)">{title}</h2>
			<p className="m-0">{description}</p>
			<div className="flex flex-wrap items-center gap-3">{children}</div>
			<CodeBlock code={code} />
		</section>
	);
}
