<script lang="ts">
    import Section from "../Section.svelte";
    import type { Component } from "svelte";
    import { site } from "#lib/site.ts";

    interface PaperMeta {
        title: string;
        venue: string;
        year: number;
        url: string;
    }

    // Each paper is a markdown file: frontmatter for the citation, body for a one-line note
    const modules = import.meta.glob<{ default: Component; metadata: PaperMeta }>(
        "/src/content/research/*.md",
        { eager: true }
    );

    const papers = Object.values(modules)
        .map((m) => ({ ...m.metadata, Body: m.default }))
        .sort((a, b) => b.year - a.year || a.title.localeCompare(b.title));
</script>

<Section title="Selected Research">
    <ul class="list-disc list-inside text-gray-600 space-y-1">
        {#each papers as { Body, title, venue, year, url } (url)}
            <li><strong><a href={url} target="_blank">{title} — {venue} {year}</a></strong>: <span class="note"><Body /></span></li>
        {/each}
    </ul>

    <p>
        Find more of my research on <a href={site.links.scholar} target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Google Scholar</a> and my <a href={site.links.orcid} target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">ORCID profile</a>.
    </p>
</Section>

<style>
    /* The note is markdown, so it renders as a paragraph; keep it on the citation's line */
    .note :global(p) {
        display: inline;
    }
</style>
