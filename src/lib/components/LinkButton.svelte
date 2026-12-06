<script lang="ts">
    import type { Snippet } from "svelte";

    let { href, children }: { href: string; children?: Snippet } = $props();

    // Open links to other sites in a new tab
    const external = $derived(/^https?:\/\//.test(href));
</script>

<a
    {href}
    target={external ? "_blank" : undefined}
    rel={external ? "noopener noreferrer" : undefined}
    class="link-button"
>
    {@render children?.()}
</a>

<style>
    .link-button {
        display: inline-block;
        margin: 0.5rem 0.5rem 0.5rem 0;
        padding: 0.5rem 1rem;
        border-radius: 0.5rem;
        background: #15305c;
        color: white !important;
        font-weight: 600;
        text-decoration: none !important;
        transition: background 0.15s;
    }

    .link-button:hover {
        background: #1f4585;
    }
</style>
