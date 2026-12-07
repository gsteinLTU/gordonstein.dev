import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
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
			select_template: (id) => id.includes('/src/content/') ? false : undefined
		}),

		sveltekit({
			// Consult https://svelte.dev/docs/kit/integrations
			// for more information about preprocessors
			extensions: ['.svelte', '.md'],
			preprocess: vitePreprocess(),
			// Static adapter configuration for GitHub Pages
			adapter: adapter({
				pages: 'build',
				assets: 'build',
				fallback: undefined,
				precompress: false,
				strict: true
			})
		}),
		Icons({ compiler: 'svelte' })
	],
	server: {
		allowedHosts: ['localhost', '.loca.lt'],
	}
});
