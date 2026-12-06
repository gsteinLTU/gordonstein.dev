<script lang="ts">
    import { base } from "$app/paths";
    import type { CardModule } from "$lib/cards";
    import ProjectCard from "./ProjectCard.svelte";

    // The result of an eager import.meta.glob over card markdown files:
    // frontmatter fields become the card's props, and the body becomes its text
    let { modules }: { modules: Record<string, CardModule> } = $props();

    const cards = $derived(
        Object.values(modules)
            .map((m) => ({ ...m.metadata, Body: m.default }))
            .sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity))
    );

    const resolveLink = (link?: string) =>
        !link ? null : /^https?:\/\//.test(link) ? link : `${base}/${link}`;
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
