import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import Icons from 'unplugin-icons/vite';
import { mdsvex } from 'mdsvex';

export default defineConfig({
	plugins: [
		tailwindcss(),
		mdsvex({
			extensions: ['.md'],
			templates: { default: './src/lib/components/ProjectLayout.svelte' },
			// Card blurbs under src/content are embedded in other pages, not wrapped as pages
			select_template: (id) => (id.includes('/src/content/') ? false : undefined),
			// Prefix root-relative links/images (e.g. /foo.png) with the site base path
			links: { base: { import: 'resolve', from: '$app/paths' } }
		}),
		sveltekit(),
		Icons({compiler: 'svelte'})
	],
	server: {
		allowedHosts: ['localhost', '.loca.lt'],
	},
	esbuild: {
		target: 'esnext',
	},
});
