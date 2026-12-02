<script lang="ts">

  function handleScrollTrigger() {
    const nextSection = document.querySelector('.scrolly-wrapper');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  }

  import { Tween } from 'svelte/motion';
  import {cubicOut} from 'svelte/easing';
  import {fade, draw} from 'svelte/transition';
  import {STEPS, FINANCIALS, IMPACTS, BOTTLENECKS, REFORMS} from '../lib/HCDTdata.js';
  import {scaleLinear, computeStackedSegments, formatNairaBillions} from '../utils/chartMath'

  let activeStep = $state(0);
  let isDemandRate = $state(false);
  let activeBottleneck = $state(BOTTLENECKS[0]);
  let flippedCards = $state<Record<string, boolean>>({});
  

  const animateRate = new Tween(FINANCIALS.currentLawRate, {duration: 450, easing: cubicOut});

  //reactively push new target value to the tweened store when toggle changes
$effect(() => {
    animateRate.target = isDemandRate
      ? FINANCIALS.communityDemandRate
      : FINANCIALS.currentLawRate;
  });



  // geometry and data
  const SVG_WIDTH = 700;
  const BAR_START_X = 40;
  const MAX_BAR_WIDTH = 620;

  let currentStepData = $derived(STEPS[activeStep]);
  let hcdtBarWidth = $derived(scaleLinear(animateRate,FINANCIALS.communityDemandRate, MAX_BAR_WIDTH));
  let sampleNairaYield = $derived(animateRate.current * FINANCIALS.sampleOpexBillions);

  let stackedPool = $derived(computeStackedSegments(FINANCIALS.splits, MAX_BAR_WIDTH, BAR_START_X));


  function toggleCard(id: string) {
    flippedCards[id] = !flippedCards[id];
  }

  



</script>


<article class="graphic-card">
  
  <!--stepper navigation-->
  <nav class="step-tabs" >
    {#each STEPS as step, index}
    <button
      role="tab"
      aria-selected={activeStep === index}
      class="tab-btn"
      class:active={activeStep === index}
      onclick={() => (activeStep = index)}
    >
    {step.tab}
    </button>
    {/each}
  </nav>

  <!--interactive stage-->
  <div class="stage-container">
    {#if activeStep < 4}
      <svg
        viewBox =" 0 0 {SVG_WIDTH} 330"
        class="editorial-svg"
        role="img"
        aria-label={currentStepData.headline}
        >
          <!--step 0-->
          {#if activeStep === 0}
            <g transition:fade={{duration: 200}}>
              <!--dynamic bar-->
              <text x={BAR_START_X} y="165" class="svg-label">
                Host Community Trust ({isDemandRate ? 'Community Demand: 10%' : 'Current PIA Law: 3%'} of Annual OPEX)
              </text>

              <!-- Live Readout Above Right Side of Bar (Never Overflows SVG) -->
    <text
      x={BAR_START_X + MAX_BAR_WIDTH}
      y="95"
      text-anchor="end"
      class="svg-value tabular"
    >
      {(animateRate.current * 100).toFixed(1)}% ({formatNairaBillions(sampleNairaYield)} per ₦100B OPEX)
    </text>

    <!-- Background Track (10% Ceiling) -->
    <rect
      x={BAR_START_X}
      y="112"
      width={MAX_BAR_WIDTH}
      height="54"
      rx="4"
      fill="#E2E8F0"
    />

    <!-- Animated OPEX Contribution Bar -->
    <rect
      x={BAR_START_X}
      y="112"
      width={hcdtBarWidth}
      height="54"
      rx="4"
      fill={isDemandRate ? '#0D9488' : '#0F766E'}
    />

                <!-- Scale Reference Line (0% to 10%) -->
    <line
      x1={BAR_START_X}
      y1="195"
      x2={BAR_START_X + MAX_BAR_WIDTH}
      y2="195"
      stroke="#CBD5E1"
      stroke-dasharray="4 4"
    />
    <text x={BAR_START_X} y="218" class="svg-muted">0% OPEX</text>
    <text
      x={BAR_START_X + MAX_BAR_WIDTH * 0.3}
      y="218"
      class="svg-muted"
      text-anchor="middle"
    >
      3% Current Law
    </text>
    <text
      x={BAR_START_X + MAX_BAR_WIDTH}
      y="218"
      class="svg-muted"
      text-anchor="end"
    >
      10% Community Demand
    </text>
  </g>
{/if}
              <!-- STEP 1: WHERE IT GOES (75 / 20 / 5 SPLIT) -->
        {#if activeStep === 1}
          <g transition:fade={{ duration: 200 }}>
            <text x={BAR_START_X} y="55" class="svg-label">
              Cumulative HCDT Pool Disbursed &amp; Committed: ₦373B+
            </text>

            {#each stackedPool as seg}
              <rect
                x={seg.x}
                y="75"
                width={seg.width - 3}
                height="74"
                rx="4"
                fill={seg.color}
              />
              {#if seg.pct >= 0.15}
                <text x={seg.x + 14} y="108" class="svg-bar-text light">
                  {(seg.pct * 100).toFixed(0)}%
                </text>
                <text x={seg.x + 14} y="128" class="svg-sub-light">
                  {seg.label}
                </text>
              {/if}
            {/each}

            <!-- Legend / Breakdown Callouts -->
            {#each stackedPool as seg, idx}
              <g transform="translate({BAR_START_X + idx * 210}, 190)">
                <rect width="14" height="14" rx="3" fill={seg.color} />
                <text x="22" y="12" class="svg-label">
                  {seg.label} ({(seg.pct * 100).toFixed(0)}%)
                </text>
                <text x="22" y="32" class="svg-muted tabular">
                  ≈ {formatNairaBillions(FINANCIALS.totalPoolBillions * seg.pct)}
                </text>
              </g>
            {/each}
          </g>
        {/if}

        <!-- STEP 2: WHAT'S WORKING (INCORPORATION & CASE STUDIES) -->
        {#if activeStep === 2}
          <g transition:fade={{ duration: 200 }}>
            <text x={BAR_START_X} y="48" class="svg-label">
              Trust Incorporation Progress: 172 Trusts Incorporated (~70% of Mandated Settlors)
            </text>
            <rect x={BAR_START_X} y="60" width={MAX_BAR_WIDTH} height="28" rx="14" fill="#E2E8F0" />
            <rect
              x={BAR_START_X}
              y="60"
              width={MAX_BAR_WIDTH * 0.7}
              height="28"
              rx="14"
              fill="#0F766E"
            />
            <text x={BAR_START_X + 16} y="79" class="svg-sub-light">
              172 Incorporated (Active)
            </text>
            <text x={BAR_START_X + MAX_BAR_WIDTH - 16} y="79" class="svg-muted" text-anchor="end">
              ~30% Pending
            </text>

            <!-- Two Regional Highlight Boxes inside SVG -->
            {#each IMPACTS as impact, idx}
              {@const boxX = BAR_START_X + idx * 320}
              <g transform="translate({boxX}, 120)">
                <rect
                  width="300"
                  height="165"
                  rx="6"
                  fill="#FFFFFF"
                  stroke="#CBD5E1"
                />
                <text x="18" y="32" class="svg-kicker">{impact.region}</text>
                <text x="18" y="68" class="svg-big-stat">{impact.stat}</text>
                <foreignObject x="18" y="82" width="264" height="72">
                  <p class="fo-text">{impact.detail}</p>
                </foreignObject>
              </g>
            {/each}
          </g>
        {/if}

        <!-- STEP 3: WHAT'S BROKEN (FRICTION & SECTION 257 DRAIN) -->
        {#if activeStep === 3}
          <g transition:fade={{ duration: 200 }}>
            <text x={BAR_START_X} y="48" class="svg-label">
              Where Funds Stall or Drain Out of the 75% Capital Projects Pool
            </text>

            <!-- Base Pipeline Bar -->
            <rect
              x={BAR_START_X}
              y="95"
              width={MAX_BAR_WIDTH}
              height="44"
              rx="4"
              fill="#0F766E"
              opacity="0.85"
            />
            <!-- Unincorporated 30% Hatched/Dimmed Zone -->
            <rect
              x={BAR_START_X}
              y="95"
              width={MAX_BAR_WIDTH * 0.3}
              height="44"
              rx="4"
              fill="#DC2626"
              opacity="0.3"
            />

            <!-- Section 257 Downward Siphon Path -->
            <path
              d="M 525 139 L 525 195 L 565 215"
              fill="none"
              stroke="#DC2626"
              stroke-width="4"
              stroke-linecap="round"
              transition:draw={{ duration: 600 }}
            />

            <!-- Interactive Bottleneck Pins -->
            {#each BOTTLENECKS as pin}
              {@const isSelected = activeBottleneck.id === pin.id}
              <g
                class="clickable-pin"
                transform="translate({pin.x}, {pin.y})"
                onclick={() => (activeBottleneck = pin)}
                onkeydown={(e) => e.key === 'Enter' && (activeBottleneck = pin)}
                role="button"
                tabindex="0"
              >
                <circle
                  r={isSelected ? 12 : 9}
                  fill="#DC2626"
                  stroke="#FFFFFF"
                  stroke-width="2.5"
                />
                <text
                  y="-18"
                  text-anchor="middle"
                  class="svg-pin-label"
                  class:selected={isSelected}
                  >
                    {pin.label}
                </text>
              </g>
            {/each}

            <!-- Selected Bottleneck Detail Box -->
            <foreignObject x={BAR_START_X + 16} y="266" width={MAX_BAR_WIDTH - 32} height="48">
              <p class="fo-text">{activeBottleneck.summary}</p>
            </foreignObject>
          </g>
        {/if}
      </svg>

      <!-- Step 0 Interactive Toggle Controls -->
      {#if activeStep === 0}
        <div class="rate-controls">
          <span class="control-label">Simulate OPEX Rate:</span>
          <button
            class="toggle-pill"
            class:active={!isDemandRate}
            onclick={() => (isDemandRate = false)}
          >
            Current Law (3%)
          </button>
          <button
            class="toggle-pill"
            class:active={isDemandRate}
            onclick={() => (isDemandRate = true)}
          >
            Community Demand (10%)
          </button>
        </div>
      {/if}
    {:else}
      <!-- STEP 4: REFORM FLIP CARDS -->
      <div class="reform-grid" transition:fade={{ duration: 200 }}>
        {#each REFORMS as card}
          {@const showProposed = !!flippedCards[card.id]}
          <button
            class="reform-card"
            class:proposed={showProposed}
            onclick={() => toggleCard(card.id)}
            aria-pressed={showProposed}
          >
            <div class="card-header">
              <span class="badge">
                {showProposed ? 'COMMUNITY REFORM' : 'CURRENT PIA LAW'}
              </span>
              <span class="flip-hint">Click to compare ↻</span>
            </div>
            <h4>{card.title}</h4>
            <p>{showProposed ? card.proposed : card.current}</p>
          </button>
        {/each}
      </div>
    {/if}
  </div>

  <!-- Footer: Caption, Source, & Stepper Controls -->
  <footer class="card-footer">
    <div class="caption-block">
      <p class="caption">{currentStepData.caption}</p>
      <p class="source">{currentStepData.source}</p>
    </div>

    <div class="nav-buttons">
      <button disabled={activeStep === 0} onclick={() => (activeStep -= 1)}>
        ← Prev
      </button>
      <button disabled={activeStep === STEPS.length - 1} onclick={() => (activeStep += 1)}>
        Next →
      </button>
    </div>
  </footer>
</article>

 <style>
  /* --- Card Shell & Editorial Typography --- */
  .graphic-card {
    max-width: 740px;
    margin: 2rem auto;
    padding: 1.5rem;
    background: #faf9f6;
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    color: #1e293b;
  }

  .kicker {
    display: block;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: #0f766e;
    margin-bottom: 0.35rem;
  }

  .headline {
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 1.45rem;
    line-height: 1.25;
    margin: 0 0 1rem;
    color: #0f172a;
  }

  /* --- Step Navigation Tabs --- */
  .step-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    border-bottom: 1px solid #cbd5e1;
    padding-bottom: 0.75rem;
    margin-bottom: 1rem;
  }

  .tab-btn {
    background: transparent;
    border: 1px solid #cbd5e1;
    border-radius: 4px;
    padding: 0.4rem 0.7rem;
    font-size: 0.8rem;
    font-weight: 600;
    color: #475569;
    cursor: pointer;
    transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
  }

  .tab-btn:hover {
    background: #f1f5f9;
  }

  .tab-btn.active {
    background: #0f172a;
    color: #ffffff;
    border-color: #0f172a;
  }

  /* --- Visualization Stage --- */
  .stage-container {
    min-height: 330px;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .editorial-svg {
    width: 100%;
    height: auto;
    display: block;
  }

  .tabular {
    font-variant-numeric: tabular-nums;
  }

  /* --- SVG Text & Pins --- */
  .svg-label {
    font-size: 13px;
    font-weight: 600;
    fill: #1e293b;
  }

  .svg-muted {
    font-size: 12px;
    fill: #64748b;
  }

  .svg-bar-text.dark {
    font-size: 13px;
    font-weight: 700;
    fill: #1e293b;
  }

  .svg-bar-text.light {
    font-size: 18px;
    font-weight: 700;
    fill: #ffffff;
  }

  .svg-sub-light {
    font-size: 12px;
    font-weight: 600;
    fill: #f8fafc;
  }

  .svg-value {
    font-size: 13px;
    font-weight: 700;
    fill: #0f766e;
  }

  .svg-kicker {
    font-size: 11px;
    font-weight: 700;
    fill: #0f766e;
    text-transform: uppercase;
  }

  .svg-big-stat {
    font-family: Georgia, serif;
    font-size: 24px;
    font-weight: 700;
    fill: #0f172a;
  }

  .svg-pin-label {
    font-size: 12px;
    font-weight: 600;
    fill: #7f1d1d;
  }

  .svg-pin-label.selected {
    font-weight: 800;
    text-decoration: underline;
  }

  .svg-danger-title {
    font-size: 13px;
    font-weight: 700;
    fill: #991b1b;
  }

  .clickable-pin {
    cursor: pointer;
  }

  .fo-text {
    margin: 0;
    font-size: 12.5px;
    line-height: 1.4;
    color: #334155;
  }

  .fo-text.danger {
    color: #7f1d1d;
  }

  /* --- Step 0 Rate Simulator Controls --- */
  .control-bar {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 0.5rem;
    padding: 0.6rem 0.8rem;
    background: #f1f5f9;
    border-radius: 4px;
  }

  .control-label {
    font-size: 0.82rem;
    font-weight: 600;
    margin-right: auto;
  }

  .toggle-pill {
    padding: 0.35rem 0.75rem;
    font-size: 0.8rem;
    font-weight: 600;
    border: 1px solid #cbd5e1;
    border-radius: 999px;
    background: #ffffff;
    color: #1e293b;
    cursor: pointer;
    transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
  }

  .toggle-pill.active {
    background: #0f766e;
    color: #ffffff;
    border-color: #0f766e;
  }

  /* --- Step 4 Reform Comparison Cards --- */
  .reform-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 0.85rem;
    padding: 0.5rem 0;
  }

  .reform-card {
    text-align: left;
    background: #ffffff;
    border: 1.5px solid #cbd5e1;
    border-radius: 6px;
    padding: 1rem;
    cursor: pointer;
    transition: border-color 0.2s ease, background-color 0.2s ease;
  }

  .reform-card.proposed {
    border-color: #0f766e;
    background: #f0fdfa;
  }

  .reform-top {
    display: flex;
    justify-content: space-between;
    font-size: 0.7rem;
    font-weight: 700;
    margin-bottom: 0.5rem;
  }

  .reform-badge {
    color: #64748b;
  }

  .reform-card.proposed .reform-badge {
    color: #0f766e;
  }

  .flip-hint {
    color: #94a3b8;
  }

  .reform-title {
    margin: 0 0 0.4rem;
    font-size: 1rem;
    color: #0f172a;
  }

  .reform-body {
    margin: 0;
    font-size: 0.85rem;
    line-height: 1.45;
    color: #334155;
  }

  /* --- Footer & Prev/Next Controls --- */
  .card-footer {
    border-top: 1px solid #e2e8f0;
    margin-top: 1rem;
    padding-top: 0.85rem;
  }

  .caption {
    margin: 0 0 0.75rem;
    font-size: 0.92rem;
    line-height: 1.5;
    color: #334155;
  }

  .footer-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
  }

  .source {
    font-size: 0.75rem;
    color: #64748b;
  }

  .prev-next {
    display: flex;
    gap: 0.4rem;
  }

  .prev-next button {
    padding: 0.3rem 0.65rem;
    font-size: 0.8rem;
    font-weight: 600;
    background: #ffffff;
    border: 1px solid #cbd5e1;
    border-radius: 4px;
    color: #1e293b;
    cursor: pointer;
  }

  .prev-next button:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
</style>          