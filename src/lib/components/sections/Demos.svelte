<script lang="ts">
    import type { CardModule } from "#lib/cards.ts";
    import CardList from "../CardList.svelte";
    import Section from "../Section.svelte";

    const modules = import.meta.glob<CardModule>("/src/content/demos/*.md", { eager: true });
</script>

<Section title="Experiments">
    <CardList {modules} />
</Section>
