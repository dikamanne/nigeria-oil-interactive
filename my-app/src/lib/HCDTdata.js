

export const STEPS = [
{
    id: 0, 
    tab: 'How Money Enters',
    headline: '..', 
    caption: 'Under the Petroleum Industry Act (2021), oil operators settled across the Niger Delta are required to contribute 3% of their prior-year operating expenditure (OPEX) to host communities',
    source: 'Petroleum Industry Act(2021), Sections 240 and 9'
},
{
    id: 1, 
    tab: 'Where It Goes',
    headline: '..',
    caption: 'Once funds are deposited into a HDCT they go through a 75/20/5 internal allocation split. 75% goes to capital projects, 20% to a reserve fund and 5% to administrative duties',
    source: 'Source: PIA 2021 Section 244; NUPRC HCDT Compliance Reports'
},
{
    id: 2,
    tab: "What's Working",
    headline: '172 HCDTs established and Early Infrastructure Delivery',
    caption: 'Over 70% of expected trusts have been incorporated under NUPRC oversight, unlocking multi-billion-Naira pools for clinics, roads, and enterprise hubs across the Niger Delta.',
    source: 'Source: NUPRC Official Disclosures (2026); BudgIT Tracka'
},
{
    id: 3,
    tab: "What's Broken",
    headline: 'Bottlenecks preventing funds from reaching citizens',
    caption: 'Roughly 30% of operators have yet to incorporate trusts, litigation freezes active accounts, and Section 257 deducts pipeline vandalism repair costs straight from the 75% community project budget.', 
    source: 'Source: PIA Section 257; Civil Society & NUPRC Audit Briefs',
},
{
    id: 4,
    tab: 'Way Forward',
    headline: 'Four Reforms Communities Are Demanding',
    caption:'Click each card below to compare the current statutory rule against the reforms advocated by Niger Delta host communities and accountability groups.',
    source: 'Source: Host Community Coalitions & Policy Reform Proposals'
}
]

export const FINANCIALS = {
  currentLawRate: 0.03,
  communityDemandRate: 0.10,
  sampleOpexBillions: 100, // Used to illustrate tangible Naira impact on a ₦100B OPEX
  totalPoolBillions: 373,
  splits: [
    { id: 'projects', label: 'Capital Projects', pct: 0.75, color: '#0F766E' },
    { id: 'reserve', label: 'Reserve Fund', pct: 0.20, color: '#2563EB' },
    { id: 'admin', label: 'Admin Costs', pct: 0.05, color: '#64748B' }
  ]
};

export const IMPACTS = [
  {
    region: 'Rivers State (Obagi / TotalEnergies)',
    stat: '500+ Projects',
    detail: 'Delivered cottage hospitals, internal road networks, and a community water bottling enterprise.'
  },
  {
    region: 'Bayelsa State (KEFFESO HCDT)',
    stat: '₦15B+ Surplus',
    detail: 'Built one of the largest first-year community trust reserves across coastal host settlements.'
  }
];

export const BOTTLENECKS = [
  {
    id: 'unincorporated',
    label: '~30% Unincorporated',
    x: 135,
    y: 115,
    summary: 'Roughly 30% of mandated settlors have delayed trust incorporation, stalling initial OPEX deposits.'
  },
  {
    id: 'litigation',
    label: 'Litigation Freezes',
    x: 340,
    y: 115,
    summary: 'Boundary disputes and Board of Trustees (BOT) selection conflicts have frozen disbursement accounts.'
  },
  {
    id: 'sec257',
    label: 'Sec. 257 Vandalism Drain',
    x: 525,
    y: 235,
    summary: 'Under Section 257, communities forfeit project funds equivalent to repair costs when third-party sabotage occurs.'
  }
];

export const REFORMS = [
  {
    id: 'rate',
    title: 'Raise OPEX Share',
    current: 'Operators contribute 3% of prior-year actual OPEX (PIA Sec. 240).',
    proposed: 'Increase statutory contribution to 10% OPEX to match environmental and social costs.'
  },
  {
    id: 'sec257',
    title: 'Repeal Section 257',
    current: 'Entire communities lose project funds when pipelines are vandalized.',
    proposed: 'Repeal collective financial punishment; hold security agencies and perpetrators liable.'
  },
  {
    id: 'audits',
    title: 'Independent OPEX Audits',
    current: 'Operators self-report OPEX figures with limited public verification.',
    proposed: 'Mandate independent forensic audits of operator OPEX published openly by NUPRC.'
  },
  {
    id: 'governance',
    title: 'Grassroots Board Control',
    current: 'Settlors hold heavy influence over Board of Trustees appointments.',
    proposed: 'Ensure democratic community nomination and transparent public tracking of all contracts.'
  }
];