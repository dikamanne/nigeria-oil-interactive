<script>
  import Hero from '../components/Hero.svelte';
  import PipelineGraphic from '../components/PipelineGraphic.svelte';
  import Intro from '../components/Intro.svelte';
  import Conclusion from '../components/Conclusion.svelte';
  import LawsText from '../components/LawsText.svelte';
  import HCDTText from '../components/HCDTText.svelte';
  import HCDT from '../components/HCDT.svelte'
</script>

<Hero />
<Intro />
<PipelineGraphic  />
<LawsText />
<HCDTText />
<HCDT />
<Conclusion />




<footer class="development-sandbox-footer">
  <p>passion child of dika manne</p>
</footer>

<style>
  .development-sandbox-footer {
    height: 60vh;
    background-color: #0b0c10;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #4a5568;
    font-family: monospace;
    font-size: 0.9rem;
    border-top: 1px solid #1a202c;
  }
</style>
