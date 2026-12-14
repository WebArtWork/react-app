import type { ButtonHTMLAttributes } from 'react';

/** The plain button of this app, sized for touch (at least 44 px). */
export function Button({ className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
	return (
		<button
			type="button"
			{...props}
			className={`theme-interactive theme-focus inline-flex min-h-11 items-center justify-center gap-2 rounded-(--radius-btn) border border-(--c-border) bg-(--c-bg-tertiary) px-4 font-medium text-(--c-text-strong) hover:border-(--c-text-muted) disabled:opacity-50 aria-pressed:border-(--c-primary) aria-pressed:bg-(--c-primary) aria-pressed:text-(--c-on-primary) ${className}`}
		/>
	);
}
