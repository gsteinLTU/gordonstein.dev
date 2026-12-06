// Markdown documents compiled by mdsvex are Svelte components
declare module '*.md' {
	import type { Component } from 'svelte';
	const component: Component;
	export default component;
	export const metadata: Record<string, unknown> | undefined;
}
