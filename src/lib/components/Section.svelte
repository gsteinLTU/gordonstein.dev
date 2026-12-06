<script lang="ts">
    import type { Snippet } from "svelte";

    let { title, children }: { title: string; children?: Snippet } = $props();
</script>

<section class="mt-6 text-left">
    <h2 class="text-2xl font-bold mb-2">{title}</h2>
    {@render children?.()}
</section>

<style>
    section {
        margin-bottom: 2rem;
    }

    section h2::after {
        content: '';
        display: block;
        height: 4px;
        background: #15305c;
        margin: 8px auto 0;
    }
</style>
