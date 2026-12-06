<script lang="ts">
    import { base } from "$app/paths";
    import type { Component } from "svelte";
    import ProjectCard from "../ProjectCard.svelte";
    import Section from "../Section.svelte";

    interface ProjectMeta {
        title: string;
        order?: number;
        technologies?: string;
        image?: string;
        github?: string;
        // Slug of a detail page under routes/projects/
        page?: string;
    }

    // Each card is a markdown file: frontmatter for the fields, body for the blurb
    const modules = import.meta.glob<{ default: Component; metadata: ProjectMeta }>(
        "/src/content/projects/*.md",
        { eager: true }
    );

    const projects = Object.values(modules)
        .map((m) => ({ ...m.metadata, Body: m.default }))
        .sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity));
</script>
<Section title="Selected Projects">
    {#each projects as { Body, page, ...project } (project.title)}
        <ProjectCard
            title={project.title}
            technologies={project.technologies}
            image={project.image}
            github={project.github}
            link={page ? `${base}/projects/${page}` : null}
        >
            <Body />
        </ProjectCard>
    {/each}
</Section>
