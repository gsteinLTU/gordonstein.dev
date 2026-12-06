<script lang="ts">
    import Section from "../Section.svelte";
    import About from "../../../content/about.md";
</script>

<Section title="About Me">
    <div class="about">
        <About />
    </div>
</Section>

<style>
    /* Style the elements the markdown renders */
    .about {
        color: #4b5563;
    }

    .about :global(p) {
        margin-bottom: 0.75rem;
    }

    .about :global(ul) {
        list-style: disc inside;
    }

    .about :global(li + li) {
        margin-top: 0.25rem;
    }
</style>
