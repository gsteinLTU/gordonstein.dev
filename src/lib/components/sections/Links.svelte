<script lang="ts">
    import AcademiconsGoogleScholarSquare from '~icons/academicons/google-scholar-square';
    import AcademiconsOrcidSquare from '~icons/academicons/orcid-square';
    import RiLinkedinBoxFill from '~icons/ri/linkedin-box-fill';
    import RiGithubFill from '~icons/ri/github-fill';
    import { site } from '#lib/site.ts';
</script>

<div class="flex flex-row w-full justify-center items-center space-x-4 mt-3">
    <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn" class="text-gray-700 hover:text-blue-700">
        <RiLinkedinBoxFill class="w-7 h-7" />
    </a>
    <a href={site.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub" class="text-gray-700 hover:text-black">
        <RiGithubFill class="w-7 h-7" />
    </a>
    <a href={site.links.scholar} target="_blank" rel="noopener noreferrer" aria-label="Google Scholar" title="Google Scholar" class="text-gray-700 hover:text-blue-600">
        <AcademiconsGoogleScholarSquare class="w-7 h-7" />
    </a>
    <a href={site.links.orcid} target="_blank" rel="noopener noreferrer" aria-label="ORCID" title="ORCID" class="text-gray-700 hover:text-green-600">
        <AcademiconsOrcidSquare class="w-7 h-7" />
    </a>
</div>
