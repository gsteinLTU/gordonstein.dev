<script lang="ts">
    import { page } from "$app/state";
    import { site } from "#lib/site.ts";

    interface Props {
        title: string;
        description?: string;
        // Path or URL of the social preview image
        image?: string;
        // Keep a page out of search results (e.g. a work in progress)
        noindex?: boolean;
    }

    let { title, description = site.description, image = site.image, noindex = false }: Props = $props();

    const url = $derived(new URL(page.url.pathname, site.url).href);
    const imageUrl = $derived(new URL(image, site.url).href);
</script>

<svelte:head>
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={url} />
    {#if noindex}
        <meta name="robots" content="noindex" />
    {/if}

    <meta property="og:type" content="website" />
    <meta property="og:site_name" content={site.name} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={url} />
    <meta property="og:image" content={imageUrl} />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={imageUrl} />
</svelte:head>
