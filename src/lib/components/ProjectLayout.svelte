<script lang="ts">
    import type { Snippet } from "svelte";
    import Seo from "./Seo.svelte";
    import { site } from "#lib/site.ts";

    // These come from the markdown file's frontmatter
    interface Props {
        title?: string;
        description?: string;
        image?: string;
        // Work in progress: hidden from search engines and the sitemap
        draft?: boolean;
        children?: Snippet;
    }

    let { title, description, image, draft = false, children }: Props = $props();
</script>

{#if title}
    <Seo title="{title} - {site.name}" {description} {image} noindex={draft} />
{/if}

<article class="project prose max-w-none text-left">
    {#if title}
        <h1 class="text-3xl font-bold">{title}</h1>
    {/if}

    {@render children?.()}

    <p class="mt-8">
        <a href="../" class="text-blue-600 hover:underline">Return to Main Page</a>
    </p>
</article>

<style>
    .project :global(img) {
        margin-left: auto;
        margin-right: auto;
        max-width: 60%;
        border-radius: 0.5rem;
        box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
    }

    .project :global(a) {
        color: #2563eb;
        text-decoration: none;
    }

    .project :global(a:hover) {
        text-decoration: underline;
    }

    @media (max-width: 768px) {
        .project :global(img) {
            max-width: 100%;
        }
    }
</style>
