# gordonstein.dev

Personal website of Gordon Stein, PhD - research engineer working on applied AI, software systems, and computer science education.

Live at [gordonstein.dev](https://gordonstein.dev).

## Built with

- [SvelteKit](https://svelte.dev/docs/kit) (Svelte 5, TypeScript, Vite) prerendered to static files with `adapter-static`
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [mdsvex](https://mdsvex.com/) so project pages, cards, and text are written in Markdown
- [GitHub Pages](https://pages.github.com/) for hosting, deployed by [GitHub Actions](https://github.com/features/actions)

## Development

Requires Node 22.17 or newer (`.nvmrc` pins the version used to build).

```sh
npm install
npm run dev          # dev server at http://localhost:5173
npm run check        # type check
npm run build        # production build into build/
npm run preview      # serve the production build
```

## Content

Most of the site is Markdown, so adding something rarely means touching components.

| To add or change...        | Edit                                                    |
| -------------------------- | ------------------------------------------------------- |
| A project card             | `src/content/projects/<name>.md`                        |
| An experiment / demo card  | `src/content/demos/<name>.md`                           |
| A research paper           | `src/content/research/<name>.md`                        |
| The About Me text          | `src/content/about.md`                                  |
| A project detail page      | `src/routes/projects/<name>/+page.md`                   |
| Name, email, profile links | `src/lib/site.ts`                                       |

**Cards** (projects and demos) use frontmatter for their fields and the body for their text:

```md
---
title: RoboScape Online
order: 1                       # sort position on the page
technologies: TypeScript, Rust, Babylon.js
image: /robot.webp             # optional, a file in static/
github: https://github.com/...  # optional
link: projects/roboscape-online # optional: a site path or a full URL
linkText: Try It               # optional, defaults to "Learn More"
---

A short description of the project.
```

**Research papers** take `title`, `venue`, `year`, and `url` in frontmatter, with a one-line note as the body. The list sorts by year.

**Project pages** take `title` and `description` (used for search and link previews) in frontmatter, plus an optional `image` for the social preview card. Set `draft: true` on a page that isn't ready: it is marked `noindex` and left out of the sitemap. Put images next to the page and reference them as `![alt](./image.webp)` so Vite hashes and optimizes them. For a button link, import the `LinkButton` component:

```md
<script>
    import LinkButton from '#lib/components/LinkButton.svelte';
</script>

<LinkButton href="https://example.com">Visit the site</LinkButton>
```

mdsvex 1.x is not standard CommonMark: use `*bold*` and `_italic_` (single markers), because `**bold**` renders doubled tags.

## Deployment and security

Pushing to `master` builds the site and deploys it to GitHub Pages (`.github/workflows/deploy.yml`). The site is served from the root of `gordonstein.dev`.

The workflows follow a few conventions that are checked automatically:

- Third-party actions are pinned to full commit SHAs, and Dependabot proposes updates to them.
- Each job gets only the permissions it needs, and checkout does not persist credentials.
- [zizmor](https://github.com/zizmorcore/zizmor) audits the workflows on every change under `.github/`.
