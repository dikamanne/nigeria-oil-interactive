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
Let's focus on the various laws mentioned in the graphic above: the 1914 Mineral Ordinance, the 1938 Shell D'Arcy licence
and the 1969 Petroleum Decree
</p>
</div>

<style>
.paragraph-wrapper {
    padding: 3rem 4rem;
    justify-content: center;
    background-color: #FDF6E2;
    

}

.law-text-paragraph {
  color: black
}
</style>
