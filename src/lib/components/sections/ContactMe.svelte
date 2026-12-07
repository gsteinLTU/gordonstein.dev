<script lang="ts">
    import LinkButton from "../LinkButton.svelte";
    import Section from "../Section.svelte";
    import { site } from "#lib/site.ts";
</script>

<Section title="Contact Me">
    <p class="text-gray-600">Feel free to reach out if you have any questions or would like to collaborate on a project!</p>
    <LinkButton href="mailto:{site.email}" variant="pill" class="mt-2" aria-label="Contact Me via Email">Email Me</LinkButton>
</Section>
