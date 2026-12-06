<script lang="ts">
    import Section from "../Section.svelte";
    import { site } from "$lib/site";
</script>

<Section title="Contact Me">
    <p class="text-gray-600">Feel free to reach out if you have any questions or would like to collaborate on a project!</p>
    <a href="mailto:{site.email}" class="inline-block bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full mt-2" aria-label="Contact Me via Email">Email Me</a>
</Section>
