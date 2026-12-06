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
Three main laws namely: the 1914 Mineral Ordinance, the 1945 Mineral Ordinance and the 1969 Petroleum Decree stripped ownership from local communities and centralized it in the federal government causing the Niger Delta communities to fight to reform how oil wealth is shared. One of the primary responses to that struggle is the Host Community Development Trust (HCDT), established under the 2021 Petroleum Industry Act. This is Nigeria’s first legally binding framework requiring oil and gas operators to directly fund development in the communities where they operate. 


While the HCDT stops short of restoring true communal ownership, it represents the federal government’s clearest attempt to share benefits directly with oil-producing towns. Over the last few years, the trust system has unlocked billions of naira for local infrastructure, yet familiar institutional weaknesses, from opaque accounting to elite capture, continue to limit its impact. The breakdown below tracks what the HCDT has achieved so far, where it is falling short, and why communities argue it still does not go far enough.


</p>
</div>

<style>
.paragraph-wrapper {
    padding: 3rem 4rem;
    justify-content: center;
    background-color: #FDF6E2;
    

}

.law-text-paragraph{
  color: black;
}
</style>