<script lang="ts">
    import type { CardModule } from "#lib/cards.ts";
    import CardList from "../CardList.svelte";
    import Section from "../Section.svelte";

    const modules = import.meta.glob<CardModule>("/src/content/projects/*.md", { eager: true });
</script>

<Section title="Selected Projects">
    <CardList {modules} />
</Section>
