<script lang="ts">
    import type { Snippet } from "svelte";
    import type { HTMLAnchorAttributes } from "svelte/elements";

    interface Props extends HTMLAnchorAttributes {
        href: string;
        // "default" is the navy button used inside project pages; "pill" is the
        // rounded blue call-to-action used on the home page
        variant?: "default" | "pill";
        children?: Snippet;
    }

    let { href, variant = "default", class: className = "", children, ...rest }: Props = $props();

    // Open links to other sites in a new tab
    const external = $derived(/^https?:\/\//.test(href));
</script>

<a
    {href}
    target={external ? "_blank" : undefined}
    rel={external ? "noopener noreferrer" : undefined}
    class={["link-button", variant, className]}
    {...rest}
>
    {@render children?.()}
</a>

<style>
    .link-button {
        display: inline-block;
        padding: 0.5rem 1rem;
        color: white !important;
        font-weight: 700;
        text-decoration: none !important;
        transition: background 0.15s;
    }

    /* Margins only on the default variant so callers can set their own */
    .default {
        margin: 0.5rem 0.5rem 0.5rem 0;
        border-radius: 0.5rem;
        background: #15305c;
        font-weight: 600;
    }

    .default:hover {
        background: #1f4585;
    }

    .pill {
        border-radius: 9999px;
        background: #3b82f6;
    }

    .pill:hover {
        background: #1d4ed8;
    }
</style>
