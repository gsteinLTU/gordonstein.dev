<script lang="ts">
    import type { Snippet } from "svelte";

    // `title` comes from the markdown file's frontmatter
    let { title, children }: { title?: string; children?: Snippet } = $props();
</script>

<svelte:head>
    {#if title}
        <title>{title} - Gordon Stein</title>
    {/if}
</svelte:head>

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
