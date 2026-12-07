<script lang="ts">
    import { resolve } from "$app/paths";
    import type { Path } from "$app/types";
    import type { CardModule } from "#lib/cards.ts";
    import ProjectCard from "./ProjectCard.svelte";

    // The result of an eager import.meta.glob over card markdown files:
    // frontmatter fields become the card's props, and the body becomes its text
    let { modules }: { modules: Record<string, CardModule> } = $props();

    const cards = $derived(
        Object.values(modules)
            .map((m) => ({ ...m.metadata, Body: m.default }))
            .sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity))
    );

    // Frontmatter links are free-form strings, so they can't be checked against the route types
    const resolveLink = (link?: string) =>
        !link ? null : /^https?:\/\//.test(link) ? link : resolve(link as Path);
</script>

{#each cards as { Body, link, ...card } (card.title)}
    <ProjectCard
        title={card.title}
        technologies={card.technologies}
        image={card.image}
        github={card.github}
        link={resolveLink(link)}
        linkText={card.linkText}
    >
        <Body />
    </ProjectCard>
{/each}
