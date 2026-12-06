<script lang="ts">
    import { base } from "$app/paths";
    import type { Component } from "svelte";
    import ProjectCard from "../ProjectCard.svelte";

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
<section class="mt-6 text-left">
    <h2 class="text-2xl font-bold mb-2">Selected Projects</h2>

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
</section>


<style>
    section {
        margin-bottom: 2rem;
    }

    section h2::after {
        content: '';
        position: relative;
        width: 50%;
        left: -25%;
        margin: 8px auto 0;
    }

    section h2::after {
        content: '';
        display: block;
        height: 4px;
        background: #15305c;
    }
</style>
