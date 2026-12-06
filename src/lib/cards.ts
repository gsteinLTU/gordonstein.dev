import type { Component } from "svelte";

// Frontmatter fields of a card markdown file (src/content/*/*.md)
export interface CardMeta {
    title: string;
    order?: number;
    technologies?: string;
    image?: string;
    github?: string;
    // Absolute URL, or a path within this site (e.g. projects/roboscape-online)
    link?: string;
    linkText?: string;
}

// A card markdown file as loaded by an eager import.meta.glob: the body is the
// default export, the frontmatter is `metadata`
export type CardModule = { default: Component; metadata: CardMeta };
