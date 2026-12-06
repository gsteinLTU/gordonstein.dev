<script lang="ts">
    import resume from '$lib/assets/resume.pdf';
    import ContactMe from '$lib/components/sections/ContactMe.svelte';
    import AboutMe from '$lib/components/sections/AboutMe.svelte';
    import Research from '$lib/components/sections/Research.svelte';
    import Projects from '$lib/components/sections/Projects.svelte';
    import Demos from '$lib/components/sections/Demos.svelte';
    import LinkButton from '$lib/components/LinkButton.svelte';
</script>

<div class="container mt-4 mb-6">
    <LinkButton href={resume} variant="pill" download="">Download Resume</LinkButton>
</div>

<AboutMe />
<Projects />
<Research />
<Demos />
<ContactMe />
