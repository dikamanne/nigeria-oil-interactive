<script>
  function handleScrollTrigger() {
    const nextSection = document.querySelector('.scrolly-wrapper');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  }

  import { fade } from 'svelte/transition';
</script>

<div class = "paragraph-wrapper">
<p class="law-text-paragraph">
.....
</p>
</div>

<style>
.paragraph-wrapper {
    padding: 0 4rem;
    justify-content: center;
    margin-top: 5rem;

}
</style>
