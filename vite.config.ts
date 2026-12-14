import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	plugins: [react(), tailwindcss()],
	// App ITKP keeps public files in src/assets (section 3); they are copied to the site root.
	publicDir: 'src/assets',
	build: {
		outDir: 'dist/client',
		emptyOutDir: true,
		// tools/prerender.mjs reads it to link the CSS and chunks of each pre-rendered page.
		manifest: true,
	},
	ssr: {
		// react-prime ships ESM files without "type": "module"; bundling it lets Node load the pre-render build.
		noExternal: ['@wawjs/react-prime'],
	},
	test: {
		environment: 'jsdom',
		include: ['src/**/*.spec.{ts,tsx}'],
		setupFiles: ['src/test-setup.ts'],
	},
});
