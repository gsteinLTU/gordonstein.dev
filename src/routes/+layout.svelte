<script lang="ts">
    import { asset, resolve } from '$app/paths';
    import { page } from '$app/state';
    import Links from '#lib/components/sections/Links.svelte';
    import { site } from '#lib/site.ts';
	import '../app.css';
	
	let { children } = $props();
</script>

<svelte:head>
    <link rel="icon" href={asset('fav.png')} />
    <meta name="author" content={site.name} />
</svelte:head>



<div class="md:w-2/3 w-full bg-white rounded-lg shadow-lg p-8 text-center ml-auto mr-auto mt-20">
    <div class="container">
        <!-- Only the home page has the site name as its h1; other pages have their own -->

        <svelte:element this={page.url.pathname === '/' ? 'h1' : 'p'} class="text-3xl font-bold">
            <a href={resolve('/')}>{site.name}</a>
        </svelte:element>
    </div>
    
    <div class="container">
        <h2 class="text-sm text-gray-700 md:text-xl font-semibold">{site.tagline}</h2>
    </div>
    <hr class="my-2 mb-4" />

    <Links />

    {@render children?.()}

</div>


<style>
    hr {
        content: '';
        display: block;
        height: 4px;
        background: #15305c;
    }
</style>
