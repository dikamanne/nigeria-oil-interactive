<script lang="ts">

  function handleScrollTrigger() {
    const nextSection = document.querySelector('.scrolly-wrapper');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  }

  import { Tween } from 'svelte/motion';
  import {cubicOut} from 'svelte/easing';
  import {fade, draw, fly} from 'svelte/transition';
  import {STEPS, FINANCIALS, IMPACTS, BOTTLENECKS, REFORMS} from '../lib/HCDTdata.js';
  import {scaleLinear, computeStackedSegments, formatNairaBillions} from '../utils/chartMath'
  import './HCDT.css'; 

  let activeStep = $state(0);
  let selectedIndex = $state(0);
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
  let hcdtBarWidth = $derived(
  scaleLinear(animateRate.current, FINANCIALS.communityDemandRate, MAX_BAR_WIDTH)
);
  let sampleNairaYield = $derived(animateRate.current * FINANCIALS.sampleOpexBillions);

  let stackedPool = $derived(computeStackedSegments(FINANCIALS.splits, MAX_BAR_WIDTH, BAR_START_X));


  function toggleCard(id: string) {
    flippedCards[id] = !flippedCards[id];
  }

  



</script>

<div class="HCDT"> 
<article class="graphic-card">
<div class="graphic-card-texture"></div>
  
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
              

              <!-- Live Readout Above Right Side of Bar (Never Overflows SVG) -->
              <text
                x={BAR_START_X + MAX_BAR_WIDTH}
                y="95"
                text-anchor="end"
                class="svg-value tabular"
              >
              {(animateRate.current * 100).toFixed(1)}% ({formatNairaBillions(sampleNairaYield)} per ₦100B OPEX)
              </text>

              

              <!-- Animated OPEX Contribution Bar -->
              <rect
                x={BAR_START_X}
                y="112"
                width={hcdtBarWidth}
                height="54"
                rx="4"
                fill={isDemandRate ? '#341539' : '#341539'}
                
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
                <text x={BAR_START_X} y="218" class="svg-muted" color="#0f172a">0% OPEX</text>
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
          <!-- Hand-drawn crosshatch pattern for the stalled 30% -->
  <defs>
    <pattern
      id="craft-hatch"
      width="8"
      height="8"
      patternTransform="rotate(45 0 0)"
      patternUnits="userSpaceOnUse"
    >
      <line x1="0" y1="0" x2="0" y2="8" stroke="#8C2D46" stroke-width="2.5" />
    </pattern>
  </defs>

  <text x={BAR_START_X} y="42" class="svg-label">
    Two Places Where the 75% Capital Pool Breaks Down
  </text>

  <!-- 1. Main Pipeline Bar (Plum & Lavender) -->
  <rect
    x={BAR_START_X}
    y="85"
    width={MAX_BAR_WIDTH}
    height="46"
    rx="8"
    fill="#9987A5"
    stroke="#341539"
    stroke-width="2.5"
  />

  <!-- 2. Problem A: The 30% Blocked Zone (Left side) -->
  <g
    class="clickable-pin"
    onclick={() => (selectedIndex = 0)}
    onkeydown={(e) => e.key === 'Enter' && (selectedIndex = 0)}
    role="button"
    tabindex="0"
    in:fly={{ x: -12, duration: 350, delay: 100 }}
  >
    <rect
      x={BAR_START_X}
      y="85"
      width={MAX_BAR_WIDTH * 0.3}
      height="46"
      rx="8"
      fill="url(#craft-hatch)"
      stroke="#8C2D46"
      stroke-width={selectedIndex === 0 ? 3.5 : 2}
    />
    <!-- Simple Pointer Line & Label -->
    <line
      x1={BAR_START_X + (MAX_BAR_WIDTH * 0.15)}
      y1="131"
      x2={BAR_START_X + (MAX_BAR_WIDTH * 0.15)}
      y2="165"
      stroke="#8C2D46"
      stroke-width="2.5"
      stroke-dasharray="4 3"
    />
    <text
      x={BAR_START_X + (MAX_BAR_WIDTH * 0.15)}
      y="184"
      text-anchor="middle"
      class="svg-pin-label"
      class:selected={selectedIndex === 0}
    >
      ① 30% Stalled (Unincorporated)
    </text>
  </g>

  <!-- 3. Problem B: Section 257 Downward Leak (Right side) -->
  <g
    class="clickable-pin"
    onclick={() => (selectedIndex = 1)}
    onkeydown={(e) => e.key === 'Enter' && (selectedIndex = 1)}
    role="button"
    tabindex="0"
  >
    <!-- Animated Leak Pipe -->
    <path
      d="M 520 131 L 520 175 L 555 195"
      fill="none"
      stroke="#8C2D46"
      stroke-width={selectedIndex === 1 ? 4.5 : 3}
      stroke-linecap="round"
      stroke-linejoin="round"
      in:draw={{ duration: 500, delay: 250 }}
    />
    <!-- Arrowhead -->
    <polygon
      points="552,188 564,200 547,201"
      fill="#8C2D46"
      in:fade={{ duration: 200, delay: 650 }}
    />
    <text
      x="565"
      y="220"
      text-anchor="middle"
      class="svg-pin-label"
      class:selected={selectedIndex === 1}
      in:fly={{ y: 6, duration: 300, delay: 400 }}
    >
      ② Sec. 257 Siphon Drain
    </text>
  </g>

  <!-- 4. Hand-Stamped Explanation Note Box -->
  <g transform="translate({BAR_START_X}, 242)">
    <!-- Solid ink offset shadow -->
    <rect
      x="4"
      y="4"
      width={MAX_BAR_WIDTH}
      height="66"
      rx="8"
      fill="#341539"
    />
    <!-- Cream note card -->
    <rect
      x="0"
      y="0"
      width={MAX_BAR_WIDTH}
      height="66"
      rx="8"
      fill="#F7EED6"
      stroke="#341539"
      stroke-width="2"
    />
    <foreignObject x="16" y="10" width={MAX_BAR_WIDTH - 32} height="48">
      {#key selectedIndex}
        <p class="fo-text" in:fade={{ duration: 180 }}>
          <strong>{activeBottleneck.label}:</strong> {activeBottleneck.summary}
        </p>
      {/key}
    </foreignObject>
  </g>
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
</div>

