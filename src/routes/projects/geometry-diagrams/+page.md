---
title: Geometry Diagram Generation
description: Verifiable AI-generated geometry diagrams for educational purposes.
draft: false
---

<script>
    import triangleCircles from './triangle-circles.svg';
    import LinkButton from '#lib/components/LinkButton.svelte';
</script>

Middle school geometry cannot be taught without diagrams. However, creating diagrams for every problem by hand is time-consuming and tedious. Even frontier AI models struggle to generate diagrams that are both accurate and visually appealing with high enough consistency (even 90% success means a student sees a wrong diagram too often), and image generation models may be impossible to even attempt to verify.

To address this, we created GeoGen, a system that enables LLMs to generate geometry diagrams that are machine-verifiable. GeoGen provides a domain-specific language (DSL) to describe diagrams, which creates representations defined through relationships between geometric objects. These representations can be both solved and verified by a symbolic geometry solver, ensuring that the generated diagrams are correct, while not relying on the LLM to come up with perfect numbers from memory. TikZ and SVG renderers are then used to create diagrams from these representations, allowing for high-quality visualizations.

<figure class="text-center">
    <img src={triangleCircles} alt="Triangle ABC with a red incircle centered at I and a blue circumcircle centered at O." />
    <figcaption>In this example, the red circle touches all three sides of the triangle and the blue circle passes through all three vertices.</figcaption>
</figure>

<LinkButton href="https://learning-engineering-virtual-institute.org/inside-the-engineering-hubs-new-geometry-diagram-maker-and-checker/">Read the blog post</LinkButton>
<LinkButton href="https://aclanthology.org/2026.aimecon-main.75/">AIME-Con 2026 paper</LinkButton>
<LinkButton href="https://github.com/RenaissancePhilanthropy/geometry-diagram-generator">Code on GitHub</LinkButton>

## GeoGenBench

Additionally, we created GeoGenBench, a benchmark for evaluating the performance of LLMs in generating geometry diagrams. A system for creating diagrams is unusable without validating its performance. GeoGenBench consists of a set of geometry problems with corresponding diagrams, allowing researchers to assess the accuracy and quality of LLM-generated diagrams against verified solutions.

<LinkButton href="https://neurips.cc/virtual/2026/168479">GeoGenBench paper (NeurIPS 2026)</LinkButton>
<LinkButton href="https://huggingface.co/datasets/meix/geogenbench">Dataset on Hugging Face</LinkButton>
