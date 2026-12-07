import { site } from "#lib/site.ts";

export const prerender = true;

// Every static page route; markdown pages are loaded eagerly to read `draft`
const svelteRoutes = import.meta.glob("/src/routes/**/+page.svelte");
const markdownRoutes = import.meta.glob<{ metadata?: { draft?: boolean } }>(
    "/src/routes/**/+page.md",
    { eager: true }
);

const toPath = (file: string) =>
    file.replace("/src/routes", "").replace(/\/\+page\.(svelte|md)$/, "") || "/";

export function GET() {
    const paths = [
        ...Object.keys(svelteRoutes),
        ...Object.entries(markdownRoutes)
            .filter(([, module]) => !module.metadata?.draft)
            .map(([file]) => file),
    ]
        .map(toPath)
        .filter((path) => !path.includes("["))
        .sort();

    const urls = paths.map((path) => `  <url><loc>${new URL(path, site.url).href}</loc></url>`);
    const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`;

    return new Response(body, { headers: { "Content-Type": "application/xml" } });
}
