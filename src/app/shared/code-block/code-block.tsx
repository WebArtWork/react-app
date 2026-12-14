/** A block of example code. The code itself is never translated. */
export function CodeBlock({ code, label }: { code: string; label?: string }) {
	return (
		<pre
			aria-label={label}
			className="overflow-x-auto rounded-(--radius) border border-(--c-border) bg-(--c-bg-tertiary) p-3 text-sm leading-relaxed text-(--c-text-strong)"
		>
			<code>{code.trim()}</code>
		</pre>
	);
}
